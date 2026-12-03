from pathlib import Path
from urllib.parse import urlparse
import argparse,json,zipfile
parser=argparse.ArgumentParser()
parser.add_argument('--browser', choices=['chrome', 'firefox'], default='chrome')
parser.add_argument('--dev-origin',help='Explicit loopback origin for a development-only ZIP')
args=parser.parse_args()
root=Path(__file__).resolve().parent.parent
source=(root/'extension'/'background.js').read_text()
manifest=json.loads((root/'extension'/'manifest.json').read_text())
name='send-to-sorted-extension.zip'
if args.browser == 'firefox':
    manifest['description']='Keep articles, videos and useful pages in WhatsApp. Live your life the SOR7ED way.'
    manifest['background']={'scripts':['background.js'], 'type':'module'}
    manifest['browser_specific_settings']={'gecko':{
        'id':'sor7ed-links@sor7ed.com',
        'strict_min_version':'140.0',
        'data_collection_permissions':{'required':['browsingActivity','websiteContent']},
    }}
    name=f"SOR7ED-Links-Firefox-v{manifest['version']}.zip"
if args.dev_origin:
    u=urlparse(args.dev_origin)
    if u.hostname not in {'localhost','127.0.0.1'} or u.scheme not in {'http','https'} or u.path not in {'','/'} or u.query or u.fragment or u.username:
        raise SystemExit('Development origin must be a loopback HTTP(S) origin')
    source=source.replace('"https://www.sor7ed.com"',json.dumps(args.dev_origin.rstrip('/')))
    manifest['host_permissions']=[args.dev_origin.rstrip('/')+'/*']
    name=name.removesuffix('.zip')+'-DEVELOPMENT.zip'
out=root/'dist'/name
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('manifest.json',json.dumps(manifest,indent=2)+'\n')
    z.writestr('background.js',source)
    for icon in sorted((root/'extension'/'icons').glob('*.png')):
        z.write(icon,'icons/'+icon.name)
print(out)
