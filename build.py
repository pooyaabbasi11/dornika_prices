# نسخه چندصفحه‌ای سایت برای موتورهای جستجو. ورودی: src/index.html (نسخه تک‌فایلی) و src/prices.json ؛ خروجی: out/
import re,json,base64,os,shutil,hashlib,html,threading,functools,http.server,datetime
from playwright.sync_api import sync_playwright
HOST='https://ahandornika.com'
t=open('src/index.html',encoding='utf8').read()
shutil.rmtree('out',ignore_errors=True)
for d in('out/assets','out/img'): os.makedirs(d)
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
SLUG=dict(black='varagh-siah',galv='varagh-galvanize',color='varagh-rangi',oil='varagh-roghani',inox='varagh-steel',checker='varagh-ajdar',pickled='varagh-asid-shooyi',alloy='varagh-aliaji',wear='varagh-zed-sayesh',deck='arshe-fooladi',ipe='tirahan',heb='hash',rebar='milgerd-ajdar',plain='milgerd-sade',steelbar='milgerd-aliaji',coil='kalaf',stirrup='khamoot',bedbar='milgerd-bastar',pipe='loole-siah',seamless='loole-manisman',spiral='loole-spiral',scaffold='loole-darbast',galvpipe='loole-galvanize',gaspipe='loole-gaz',indpipe='loole-sanati',furnpipe='loole-mobli',casing='loole-jedar-chah',waterpipe='loole-ab',box='profil-sakhtemani',indbox='profil-sanati',doorbox='profil-dar-va-panjere',furnbox='profil-mobli',galvbox='profil-galvanize',inoxbox='profil-steel',zbox='profil-z',angle='nabshi',channel='navdani',tee='separi',mesh='mesh-fooladi',wire='sim-maftool',rabitz='rabits',barbed='sim-khardar',net='toori-felezi',panel='sandwich-panel',billet='shemsh')
URL={'home':'/','prices':'/prices/','weight':'/weight/','about':'/about/','contact':'/contact/',**{k:f'/{v}/' for k,v in SLUG.items()}}
# --- تصاویر به فایل ---
ext={'image/jpeg':'jpg','image/png':'png','image/svg+xml':'svg','video/mp4':'mp4','image/webp':'webp'}
def save(uri,name=None):
    mt,b=re.match(r'data:([^;]+);base64,(.*)',uri,re.S).groups();raw=base64.b64decode(b)
    name=(name or 'g-'+hashlib.md5(raw).hexdigest()[:8])+'.'+ext[mt];open('out/img/'+name,'wb').write(raw)
    if mt!='image/jpeg': return '/img/'+name
    from PIL import Image;import io
    w=name[:-3]+'webp';Image.open(io.BytesIO(raw)).convert('RGB').save('out/img/'+w,quality=78,method=6);return '/img/'+(w if os.path.getsize('out/img/'+w)<len(raw) else name)
m=re.search(r'const IMG=(\{.*?\})(?=[;\n])',t);IMG=json.loads(m.group(1))
IMG={k:save(v,k.replace('_','-')) for k,v in IMG.items()}
t=t[:m.start()]+'const IMG='+json.dumps(IMG)+t[m.end():]
t=re.sub(r'data:(?:image|video)/[a-z0-9+]+;base64,[A-Za-z0-9+/=]+',lambda m:save(m.group(0)),t)
# --- پیوندها ---
U=lambda k:URL[{'sheet':'black','products':'prices'}.get(k,k)]
t=re.sub(r'href="#(home|prices|weight|about|contact)"',lambda m:f'href="{U(m.group(1))}"',t)
t=t.replace('href="#${k}"','href="${U[k]}"').replace('href="#${a}"','href="${U[a]}"')
assert 'href="#' not in t,re.findall('href="#[^"]*"',t)
css=t[t.index('<style>')+7:t.index('</style>')].replace('url("fonts/','url("/fonts/')
js=t[t.index('<script>')+8:t.index('</script>')]
body=t[t.index('<header>'):t.index('<script>')]
# --- اسکریپت ---
js=rep(js,js[js.index('const PRICES='):js.index('\n',js.index('const PRICES='))],'const PRICES={cats:{}};\nconst U='+json.dumps(URL)+';')
js=rep(js,"const $=i=>document.getElementById(i),","const $=i=>document.getElementById(i)||document.createElement('div'),PG=document.body.dataset.pg,")
js=rep(js,"hours:''","hours:'شنبه تا چهارشنبه ۹ الی ۱۷، پنجشنبه ۹ الی ۱۳',map:'https://maps.google.com/maps?cid=2924923186450942977'")
js=rep(js,"['نشانی',esc(INFO.address)]","['نشانی',esc(INFO.address)+(INFO.map?`<br><a class=\"lk\" style=\"font-size:17px\" href=\"${INFO.map}\" target=\"_blank\" rel=\"noopener\">مشاهده موقعیت و مسیریابی</a>`:'')]")
js=rep(js,"save();fields()}});\nfields();","save();if(PG==='weight')fields()}});\nif(PG==='weight')fields();")
js=rep(js,"PRODUCTS[k].l=cl(d.cats[k]).map(g=>({u:'',v:'',d:'',...g}))};","PRODUCTS[k].l=cl(d.cats[k]).map(g=>fresh({u:'',v:'',d:'',...g}))};")
js=rep(js,"const setP=","/* قیمتی که بیش از ۴۵ روز به‌روز نشده باشد، نمایش داده نمی‌شود و استعلامی است */\nconst MO=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'],jd=(y,m,q)=>y*365.2422+(m<7?(m-1)*31:186+(m-7)*30)+q,NOW=(()=>{try{const o={};new Intl.DateTimeFormat('en-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric',timeZone:'Asia/Tehran'}).formatToParts(new Date()).forEach(p=>o[p.type]=parseInt(p.value));return jd(o.year,o.month,o.day)||0}catch(e){return 0}})();\nconst fresh=g=>{const l=[...en(g.d).matchAll(/([0-9]+)([^0-9:؛]+)([0-9]{4})/g)].map(m=>MO.indexOf(m[2])<0?NOW:jd(+m[3],MO.indexOf(m[2])+1,+m[1]));return NOW&&l.length&&NOW-Math.max(...l)>45?{...g,d:'',r:g.r.map(r=>[r[0],r[1],0])}:g};\nconst setP=")
js=rep(js,"$('aboutsl').innerHTML=","if(PG==='about')$('aboutsl').innerHTML=")
js=rep(js,"const s=$('shot').classList.toggle('still');","const s=$('shot').classList.toggle('still'),hv=$('hv');s?hv.pause():hv.play();")
js=rep(js,"const N='#1d256e',O='#f07800'","const N='#e3e9f1',O='#4aaeff'")
a=js.index('function go(){');js=js[:a]+'''/* همه دامنه‌های جانبی به نشانی اصلی منتقل می‌شوند */
if(/(^www\\.ahandornika\\.com|ahandornika\\.ir)$/.test(location.hostname))location.replace('https://ahandornika.com'+location.pathname+location.search+location.hash);
/* هر محصول صفحه و نشانی مستقل دارد؛ نشانی‌های قدیمی دارای # به صفحه جدید منتقل می‌شوند */
{const h={sheet:'black',products:'prices'}[location.hash.slice(1)]||location.hash.slice(1);if(PG==='home'&&h!=='home'&&U[h])location.replace(U[h])}
document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')===U[PG]&&a.setAttribute('aria-current','page'));
$('mo').toggleAttribute('aria-current',!!PRODUCTS[PG]||PG==='prices');
fetch('/prices.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(!d)return;setP(d);if(PRODUCTS[PG])product(PG);else if(PG==='prices')prices();document.documentElement.dataset.ready=1}).catch(()=>{});
}
'''
js=rep(js,"['نشانی',esc(INFO.address)","['اینستاگرام','<a href=\"https://www.instagram.com/ahandornika/\" dir=\"ltr\" target=\"_blank\" rel=\"noopener\">@ahandornika</a>'],['نشانی',esc(INFO.address)")
bottom_ig='<a href="https://www.instagram.com/ahandornika/" target="_blank" rel="noopener">صفحه اینستاگرام</a>'
# ثبت سفارش قبل از رسیدن قیمت‌ها هم نام همان ردیف را از جدول بردارد
js=rep(js,"n=g?g.n+' '+row[0]+(row[1]?'، '+row[1]:''):x.n;","n=g?g.n+' '+row[0]+(row[1]?'، '+row[1]:''):(b.closest('tr')?.cells[0].firstChild.textContent||x.n);")
js=js.replace('<img src="${IMG[\'z_\'+i]}" alt="عکس ${name}">','<img src="${IMG[\'z_\'+i]}" alt="${CAP[i]||name} - آهن استیل درنیکا" loading="lazy">')
CAP=dict(yard='انبار ورق سیاه',hall='رول ورق سیاه زیر جرثقیل',plates='بارگیری ورق ضخیم با لیفتراک',coils2='رول‌های ورق سیاه',chain='ورق فابریک مهارشده روی تریلی',truck='بارگیری ورق سیاه در کامیون',flat='بسته‌های ورق برش‌خورده',uncoil='باز کردن رول ورق',beams='حمل تیرآهن با تریلی',beams2='بسته‌های تیرآهن روی تریلی',castel='تیرآهن لانه‌زنبوری',net='توری فلزی پرسی',seam='لوله مانیسمان ضخیم',sheettruck='حمل ورق با تریلی',cut='ورق سیاه کنار دستگاه برش',galv='رول ورق گالوانیزه در انبار',galvtruck='حمل رول ورق گالوانیزه با تریلی',unpfork='بارگیری ناودانی با لیفتراک',unp='شاخه‌های ناودانی',stack='بسته‌های پروفیل در انبار',truckbox='حمل پروفیل با تریلی',racks='لوله در قفسه انبار',blue='رول ورق رنگی بسته‌بندی‌شده')
assert js.count('const slides=')==1;js=js.replace('const slides=','const CAP='+json.dumps(CAP,ensure_ascii=False)+',slides=')
js=js.replace('autoplay muted loop playsinline></video>','autoplay muted loop playsinline preload="none"></video>')
js=js.replace('alt="" width="640" height="480"></a>`','alt="${x.n}" width="640" height="480" loading="lazy"></a>`')
ver=lambda s:hashlib.md5(s.encode()).hexdigest()[:8]
open('out/assets/app.js','w',encoding='utf8').write(js)
css+='''
.faq{padding-bottom:64px}.faq h3{margin:26px 0 0;font-size:18px}.faq p{margin-top:6px;color:#3d4468;line-height:2.05;max-width:60em}
.art{max-width:820px;margin:auto}.art p,.art li{color:#3d4468;line-height:2.1}.art p{margin-top:14px}.art h2{margin-top:40px}.art td,.art th,.art th:last-child,.art td:last-child{text-align:center}.art .bc{margin:0}.art .hb{justify-content:flex-start}.art td:first-child{font-weight:700}
.rl{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:26px}.rl a{display:block;background:#fff;border:1px solid var(--line);border-top:5px solid var(--org);border-radius:var(--rd);padding:20px;font-weight:700}.rl a:hover{border-color:var(--blue)}.rl small{display:block;font-weight:400;color:var(--soft);margin-top:6px}
'''
css=re.sub(r',url\("https://cdn[^)]*\) format\("woff2"\)','',css);assert 'cdn.' not in css
os.makedirs('out/fonts');shutil.copy('src/fonts/Vazirmatn.woff2','out/fonts/')
css+=open('theme.css',encoding='utf8').read()+open('dark.css',encoding='utf8').read()+open('post.css',encoding='utf8').read()
open('out/assets/app.css','w',encoding='utf8').write(css)
P=json.load(open('src/prices.json',encoding='utf8'));json.dump(P,open('out/prices.json','w',encoding='utf8'),ensure_ascii=False)
JV,CV=ver(js),ver(css)
# --- قطعه‌های بدنه ---
views={k:re.search(rf'<div id="v-{k}"',body).start() for k in('home','product','prices','weight','about','contact')}
end=body.index('</main>');o=sorted(views.items(),key=lambda x:x[1])
sect={k:body[p:(o[i+1][1] if i+1<len(o) else end)].replace(' hidden>','>',1) if k!='home' else body[p:o[i+1][1]] for i,(k,p) in enumerate(o)}
top,bottom=body[:o[0][1]],body[end:]
bottom=rep(bottom,'<h3>دسترسی سریع</h3>','<h3>دسترسی سریع</h3><a href="/rahnama/">راهنمای خرید و جدول وزن</a>')
bottom=rep(bottom,'کانال رسمی تلگرام</a>','کانال رسمی تلگرام</a>'+bottom_ig)
NAMES=json.loads(json.dumps({k:n for k,n in re.findall(r"\['(\w+)','([^']+)','\w*','\w*'",js[js.index('const GROUPS='):js.index('const PRICES=')]) if k in SLUG}));assert set(SLUG)==set(NAMES),set(SLUG)^set(NAMES)
fa=lambda s:re.sub(r'\d',lambda m:'۰۱۲۳۴۵۶۷۸۹'[int(m.group())],str(s)).replace(',','٬').replace('.','٫')
SHORT=dict(re.findall(r"\n (\w+):'([^']+)'",js[js.index('const SHORT='):js.index('const ABOUT=')]))
ORG={'@type':['Organization','LocalBusiness'],'@id':HOST+'/#org','name':'آهن استیل درنیکا','alternateName':['آهن درنیکا','Ahan Steel Dornika','ahandornika','آهن دورنیکا'],'url':HOST+'/','logo':HOST+'/logo.png','image':HOST+IMG['z_hall'].replace('.webp','.jpg'),'telephone':'+982192001341','address':{'@type':'PostalAddress','streetAddress':'کوی بیمه، خیابان فلسفی، نبش کوچه رستم، پلاک ۹۶','addressLocality':'تهران','addressCountry':'IR'},'geo':{'@type':'GeoCoordinates','latitude':35.7058858,'longitude':51.3172257},'hasMap':'https://maps.google.com/maps?cid=2924923186450942977','openingHoursSpecification':[{'@type':'OpeningHoursSpecification','dayOfWeek':['Saturday','Sunday','Monday','Tuesday','Wednesday'],'opens':'09:00','closes':'17:00'},{'@type':'OpeningHoursSpecification','dayOfWeek':'Thursday','opens':'09:00','closes':'13:00'}],'sameAs':['https://t.me/ahandornikaa','https://www.instagram.com/ahandornika/']}
def page(url,pid,title,desc,main,crumbs=(),img=None,extra=()):
    g=[ORG,{'@type':'WebSite','@id':HOST+'/#site','url':HOST+'/','name':'آهن استیل درنیکا','inLanguage':'fa','publisher':{'@id':HOST+'/#org'}}]
    if crumbs: g.append({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i+1,'name':n,'item':HOST+u} for i,(n,u) in enumerate([('صفحه اصلی','/'),*crumbs])]})
    g+=list(extra);e=html.escape;im=HOST+(img or IMG['z_hall']).replace('.webp','.jpg')
    s=f'''<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{HOST}{url}">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website"><meta property="og:locale" content="fa_IR"><meta property="og:site_name" content="آهن استیل درنیکا">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{HOST}{url}"><meta property="og:image" content="{im}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png" sizes="96x96"><link rel="apple-touch-icon" href="/logo.png">
<link rel="preload" href="/fonts/Vazirmatn.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/app.css?v={CV}">
<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@graph':g},ensure_ascii=False)}</script>
</head>
<body class="{'home' if pid=='home' else ''}" data-pg="{pid}">
{top}{main}{bottom}
<script src="/assets/app.js?v={JV}" defer></script>
</body>
</html>
'''
    f='out'+url+'index.html';os.makedirs(os.path.dirname(f),exist_ok=True);open(f,'w',encoding='utf8').write(s)
PAGES=[]
def add(url,*a,**k): page(url,*a,**k);PAGES.append(url)
exec(open('articles.py',encoding='utf8').read())
exec(open('faq.py',encoding='utf8').read())
lw=re.findall(r'<footer>.*?<img src="([^"]+)"',body,re.S)[0]
h=sect['home'];i=h.index('<div class="logo"><img src="');j=h.index('"',i+28);h=h[:i+28]+lw+h[j:]
i=h.index('<div class="wide">');j=h.index('</div>',i);h=h[:i]+'<div class="wide"><video id="hv" autoplay muted loop playsinline preload="metadata" poster="/img/hero-film.jpg" aria-label="مقاطع فولادی"><source src="/img/hero-film-m.mp4" type="video/mp4" media="(max-width:700px)"><source src="/img/hero-film.mp4" type="video/mp4"></video>'+h[j:]
sect['home']=h
if os.path.exists('film/hero-film.mp4'):
    for f in('hero-film.mp4','hero-film-m.mp4','hero-film.jpg'): shutil.copy('film/'+f,'out/img/'+f)
n_all=sum(len(g['r']) for c in P['cats'].values() for g in c)
add('/','home','آهن استیل درنیکا | قیمت روز میلگرد، تیرآهن، ورق و لوله','قیمت روز آهن‌آلات در آهن استیل درنیکا؛ میلگرد، تیرآهن، هاش، ورق، پروفیل، نبشی، ناودانی و لوله به تفکیک سایز و کارخانه، همراه با محاسبه وزن. تلفن ۰۲۱-۹۲۰۰۱۳۴۱',sect['home'])
add('/prices/','prices','قیمت آهن امروز | قیمت روز انواع آهن‌آلات و مقاطع فولادی',f'قیمت آهن امروز برای {fa(format(n_all,","))} محصول در {fa(len(SLUG))} دسته؛ میلگرد، تیرآهن، ورق، لوله، پروفیل، نبشی و ناودانی به تفکیک کارخانه، با خروجی اکسل.',sect['prices'],[('قیمت روز محصولات','/prices/')])
add('/weight/','weight','محاسبه وزن آهن‌آلات | میلگرد، تیرآهن، ورق، لوله و پروفیل','محاسبه آنلاین وزن میلگرد، تیرآهن، هاش، ورق، لوله، پروفیل، نبشی و ناودانی بر اساس ابعاد استاندارد، همراه با تصویر مقطع و وزن کل سفارش.',sect['weight'].replace('</div></div>\n','</div></div>\n'+GUIDE,1) if 0 else sect['weight']+GUIDE,[('محاسبه وزن','/weight/')])
add('/about/','about','درباره شرکت آهن استیل درنیکا','آشنایی با شرکت آهن استیل درنیکا، تأمین‌کننده میلگرد، تیرآهن، هاش، پروفیل، لوله و انواع ورق سیاه، روغنی، گالوانیزه و استیل در تهران.',sect['about'],[('درباره شرکت','/about/')])
add('/contact/','contact','تماس با آهن استیل درنیکا | تلفن، نشانی و ساعات پاسخ‌گویی','تلفن ۰۲۱-۹۲۰۰۱۳۴۱؛ تهران، کوی بیمه، خیابان فلسفی، نبش کوچه رستم، پلاک ۹۶. استعلام قیمت و ثبت سفارش انواع مقاطع فولادی.',sect['contact'],[('ارتباط با ما','/contact/')])
# عنوان اختصاصی بر اساس جستجوهای واقعی
TIT=dict(furnpipe='خرید لوله مبلی | قیمت روز و وزن شاخه | آهن استیل درنیکا',galvpipe='قیمت لوله گالوانیزه امروز | ساختمانی و گلخانه',galvbox='قیمت پروفیل و قوطی گالوانیزه امروز | آهن استیل درنیکا',casing='قیمت لوله جدار چاه امروز | سایز ۶ تا ۱۶ اینچ')
for k,s in SLUG.items():
    n=NAMES[k];l=P['cats'].get(k) or [];c=sum(len(g['r']) for g in l)
    fac=[]
    for g in l:
        x=g['n'].replace('⁧','').replace('⁩','').strip()
        if x not in fac and len(x)<45: fac.append(x)
    if c and fac:
        a=f'قیمت امروز {n}: {fa(c)} محصول به تفکیک سایز و کارخانه';z='. محاسبه وزن، ارزش افزوده و اکسل. تلفن ۰۲۱-۹۲۰۰۱۳۴۱';m=''
        for q in range(1,4):
            t='، '.join(x.removeprefix(n).strip() or x for x in fac[:q])
            if len(a+'، از جمله '+t+z)<=155: m='، از جمله '+t
        d=a+m+z
    else: d=f'استعلام قیمت روز {n} و ثبت سفارش در آهن استیل درنیکا. '+SHORT.get(k,'').split('. ')[0].rstrip('.')+'. تلفن ۰۲۱-۹۲۰۰۱۳۴۱'
    if k=='wire' and c: d=f'قیمت سیم مفتول امروز: {fa(c)} محصول سیاه، گالوانیزه، مسوار و اسیدشویی، و استعلام قیمت سیم مفتول استیل ۳۰۴ و ۳۱۶. تلفن ۰۲۱-۹۲۰۰۱۳۴۱'
    if len(d)>155: d=d.replace('. تلفن ۰۲۱-۹۲۰۰۱۳۴۱','.')
    if len(d)>155: d=d[:150].rsplit(' ',1)[0].rstrip('،. ')+'.'
    im=re.search(rf"\['{k}','[^']+','(\w*)'",js).group(1)
    add(f'/{s}/',k,TIT.get(k) or (lambda t:t if len(t)<=60 else f'قیمت {n} امروز | آهن استیل درنیکا')(f'قیمت {n} امروز | لیست قیمت روز آهن استیل درنیکا'),d,sect['product']+FQ(k)+RL(k),[('قیمت روز محصولات','/prices/'),('قیمت '+n,f'/{s}/')],IMG.get('w_'+im),FQL(k))
# --- پیش‌ساخت محتوا با مرورگر ---
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8200),functools.partial(Q,directory='out'));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server']);g=b.new_page(viewport=dict(width=1360,height=900))
    g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    g.on('pageerror',lambda e:print('ERR',g.url,e));done={}
    for u in PAGES:
        g.goto('http://127.0.0.1:8200'+u);g.wait_for_selector('html[data-ready]',state='attached',timeout=8000);g.evaluate("document.documentElement.removeAttribute('data-ready')")
        done[u]='<!DOCTYPE html>\n'+g.evaluate('document.documentElement.outerHTML')+'\n'
    for u,h in done.items(): open('out'+u+'index.html','w',encoding='utf8').write(h)
    # نماد سایت و لوگوی مربع
    lg=re.search(r'<div class="logo"><img src="([^"]+)"',body).group(1)
    for f,w in(('logo.png',512),('favicon.png',96)):
        g.set_viewport_size(dict(width=w,height=w));g.goto('http://127.0.0.1:8200/robots.txt') if 0 else None
        g.evaluate("([s,w])=>{document.documentElement.innerHTML=`<body style='margin:0;background:#fff;display:grid;place-items:center;height:${w}px'><img style='width:${w*.9}px' src='${s}'></body>`}",[lg,w]);g.wait_for_timeout(300);g.screenshot(path='out/'+f)
    b.close()
# --- نقشه سایت و فایل‌های جانبی ---
day=os.environ.get('DAY') or datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3.5))).date().isoformat();FIX='2026-12-28'  # تاریخ آخرین تغییر صفحه‌های ثابت
# تاریخ آخرین تغییر واقعی هر صفحه در lastmod.json نگهداری می‌شود: فقط با تغییر قیمت یا متن جلو می‌رود (این فایل باید همراه سورس کامیت شود)
LF='lastmod.json';LD=json.load(open(LF,encoding='utf8')) if os.path.exists(LF) else {}
_rows=lambda k:[[g['n'],g['r']] for g in P['cats'].get(k) or []]
_abt=js[js.index('const ABOUT='):js.index('const IMG=')]
_ab=lambda k:(re.search(rf"\n {k}:\[(.*?)\](?=,\n|\n)",_abt,re.S) or [''])[0]
_src={f'/{s_}/':[_rows(k),FQ(k),SHORT.get(k,''),_ab(k)] for k,s_ in SLUG.items()}
_src.update({f'/rahnama/{x[0]}/':[x[1],x[3]] for x in ART});_src['/']=_src['/prices/']=[_rows(k) for k in SLUG]
for u_,c_ in _src.items():
    h_=hashlib.md5(json.dumps(c_,ensure_ascii=False).encode()).hexdigest()[:12]
    if LD.get(u_,[''])[0]!=h_: LD[u_]=[h_,day]
LD={u_:LD[u_] for u_ in sorted(LD) if u_ in _src};json.dump(LD,open(LF,'w',encoding='utf8'),indent=0)
LM=lambda u:LD[u][1] if u in LD else max(DT(a[0]) for a in ART) if u in('/rahnama/','/weight/') else FIX
open('out/build.txt','w').write(hashlib.md5(json.dumps(P,sort_keys=True).encode()).hexdigest()+JV+CV+'\n')
open('out/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{HOST}{u}</loc><lastmod>{LM(u)}</lastmod></url>\n' for u in PAGES)+'</urlset>\n')
exec(open('llms.py',encoding='utf8').read())
open('out/robots.txt','w').write(f'User-agent: *\nAllow: /\n\nSitemap: {HOST}/sitemap.xml\n')
nf='<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>صفحه یافت نشد | آهن استیل درنیکا</title><link rel="stylesheet" href="/assets/app.css"></head><body><div class="w" style="text-align:center;padding-block:90px"><img src="%s" alt="آهن استیل درنیکا" style="margin:0 auto 34px;width:240px"><h1>صفحه موردنظر یافت نشد</h1><p style="margin:14px 0 28px;color:var(--soft)">ممکن است نشانی این صفحه تغییر کرده باشد.</p><a class="bt" href="/prices/">مشاهده قیمت محصولات</a></div></body></html>'%lg
import urllib.parse
old=urllib.parse.unquote('%D8%AA%DB%8C%D8%B1%D8%A7%D9%87%D9%86-%DA%86%DB%8C%D8%B3%D8%AA-%D9%82%DB%8C%D9%85%D8%AA-%D8%A7%D9%86%D9%88%D8%A7%D8%B9-%D8%AA%DB%8C%D8%B1-%D8%AA%DB%8C%D8%B1%D8%B3%D8%A8%DA%A9-%D8%B3%D9%86%DA%AF%DB%8C')
os.makedirs('out/'+old);open(f'out/{old}/index.html','w',encoding='utf8').write(f'<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>قیمت تیرآهن</title><link rel="canonical" href="{HOST}/tirahan/"><meta http-equiv="refresh" content="0;url=/tirahan/"></head><body><a href="/tirahan/">قیمت تیرآهن</a></body></html>')
open('out/404.shtml','w',encoding='utf8').write(nf)
print(len(PAGES),'pages; js',len(js)//1024,'KB; css',len(css)//1024,'KB; NAMES',len(NAMES))
