import http.server,threading,functools,re,os,json,glob
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8201),functools.partial(Q,directory='out'));threading.Thread(target=s.serve_forever,daemon=True).start()
B='http://127.0.0.1:8201';bad=set();tt={};dd={}
sm=re.findall('<loc>https://ahandornika.com([^<]+)',open('out/sitemap.xml').read())
for u in sm:
    h=open('out'+u+'index.html',encoding='utf8').read()
    for l in re.findall(r'(?:href|src)="(/[^"#?]*)',h):
        if not os.path.exists('out'+l+('index.html' if l.endswith('/') else '')): bad.add((u,l))
    assert h.count('<h1')==1,(u,h.count('<h1'));json.loads(re.search(r'ld\+json">(.*?)</script>',h,re.S).group(1))
    a,b=re.search('<title>([^<]*)',h).group(1),re.search('name="description" content="([^"]*)',h).group(1);tt.setdefault(a,[]).append(u);dd.setdefault(b,[]).append(u)
    if 'دورنیکا' in re.sub(r'<script.*?</script>','',h,flags=re.S): print('spelling',u)
print('broken',bad,'dupT',[x for x in tt.values() if len(x)>1],'dupD',[x for x in dd.values() if len(x)>1],'longest T',max(map(len,tt)),'D',max(map(len,dd)))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server'])
    for w in(1360,390):
        g=b.new_page(viewport=dict(width=w,height=850));g.on('pageerror',lambda e:print('ERR',g.url,e));g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        for u in sm:
            g.goto(B+u);g.wait_for_timeout(120);x=g.evaluate('document.documentElement.scrollWidth')
            if x!=w: print('WIDE',w,u,x)
        for u,f in(('/','home'),('/tirahan/','ipe'),('/rahnama/jadval-vazn-tirahan/','art'),('/weight/','weight'),('/contact/','contact')):
            g.goto(B+u);g.wait_for_timeout(500);g.screenshot(path=f'/tmp/s{w}{f}.png')
        g.goto(B+'/#ipe');g.wait_for_timeout(500);print('oldhash',g.url)
        g.goto(B+'/tirahan/');g.wait_for_timeout(400);g.fill('#fs','18');print('filter',g.locator('.pc tbody tr:visible').count());g.fill('#fs','');a=g.inner_text('[data-p] >> nth=0');g.locator('.vat').click(timeout=5000,no_wait_after=True);g.wait_for_timeout(200);print('on',g.evaluate("document.querySelector('.vat').checked"));print('vat',a,g.inner_text('[data-p] >> nth=0'))
        g.locator('.or:visible').first.click();print('order',g.inner_text('#odn'));g.locator('#od .x').click()
        with g.expect_download() as d:g.locator('.xb:visible').first.click()
        print('xlsx',d.value.suggested_filename);g.locator('.fl a[data-c]').click();g.wait_for_timeout(400);print(g.url,g.inner_text('#tabs2 [aria-pressed=true]'),g.inner_text('#total'))
        g.goto(B+'/milgerd-ajdar/');g.wait_for_timeout(300);g.locator('#sb').click();g.fill('#q','نبشی ۵');print('search',g.locator('#sr a').count());g.locator('#sr a').first.click();g.wait_for_timeout(300);print(g.url)
        g.route('**/prices.json',lambda r:r.abort());g.goto(B+'/tirahan/');g.wait_for_timeout(300);print('offline rows',g.locator('.pc tbody tr').count());g.locator('.or:visible').first.click();print(g.inner_text('#odn'))
