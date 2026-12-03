"""Check the distributable manifests and package boundary for both browsers."""
import json
from pathlib import Path
import subprocess
import zipfile

root = Path(__file__).resolve().parent.parent
base = json.loads((root / 'extension/manifest.json').read_text())
for browser in ('chrome', 'firefox'):
    result = subprocess.run(
        ['python3', 'scripts/package-extension.py', '--browser', browser],
        cwd=root, check=True, text=True, capture_output=True,
    )
    with zipfile.ZipFile(result.stdout.strip()) as archive:
        assert archive.testzip() is None
        assert set(archive.namelist()) == {
            'manifest.json', 'background.js',
            *[f'icons/scribble-{size}.png' for size in (16, 32, 48, 128)],
        }
        manifest = json.loads(archive.read('manifest.json'))
        assert manifest['host_permissions'] == base['host_permissions']
        assert manifest['permissions'] == base['permissions']
        assert manifest['version'] == base['version']
        assert archive.read('background.js') == (root / 'extension/background.js').read_bytes()
        if browser == 'firefox':
            assert manifest['background'] == {'scripts': ['background.js'], 'type': 'module'}
            gecko = manifest['browser_specific_settings']['gecko']
            assert gecko['id'] == 'sor7ed-links@sor7ed.com'
            assert gecko['data_collection_permissions']['required'] == ['browsingActivity', 'websiteContent']
            assert 'gecko_android' not in manifest['browser_specific_settings']
        else:
            assert manifest == base
    rejected = subprocess.run(
        ['python3', 'scripts/package-extension.py', '--browser', browser,
         '--dev-origin', 'https://untrusted.example'],
        cwd=root, capture_output=True,
    )
    assert rejected.returncode != 0
print('PASS Chrome and Firefox distribution manifests, ZIP roots, shared source, least permissions and development-origin guard')
