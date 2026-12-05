"""Transfer legacy members server-to-server. Never logs identities or proofs."""
import json, os, urllib.request
from urllib.parse import quote

ENDPOINT = 'https://www.planetsorted.com/api/cron/migrate-members'
url = os.environ['ACTIONS_ID_TOKEN_REQUEST_URL']
url += ('&' if '?' in url else '?') + 'audience=' + quote(ENDPOINT, safe='')
request = urllib.request.Request(url, headers={'Authorization':'Bearer '+os.environ['ACTIONS_ID_TOKEN_REQUEST_TOKEN']})
with urllib.request.urlopen(request, timeout=30) as response:
    token = json.load(response)['value']
mode = os.environ.get('MEMBER_MIGRATION_MODE','audit')
if mode not in ['audit','import']:
    raise SystemExit('Choose audit or import.')
request = urllib.request.Request(ENDPOINT,method='POST',data=json.dumps({'mode':mode}).encode(),
    headers={'Authorization':'Bearer '+token,'Content-Type':'application/json'})
try:
    with urllib.request.urlopen(request,timeout=290) as response:
        print('Member transfer:',json.dumps(json.load(response)))
except Exception:
    raise SystemExit('Member transfer did not finish. Inspect the authenticated service checks; no customer data is printed.')
