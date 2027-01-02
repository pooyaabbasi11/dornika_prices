
/* ================= این قسمت را ویرایش کنید ================= */
/* نرخ ارزش افزوده (درصد). included یعنی قیمت‌های پایین از قبل ارزش افزوده دارند یا نه: false = ندارند، true = دارند */
const VAT={rate:10,included:false};
const INFO={phone:'02192001341',telegram:'ahandornikaa',whatsapp:'',address:'تهران، کوی بیمه، خیابان فلسفی، نبش کوچه رستم، پلاک ۹۶',hours:'شنبه تا چهارشنبه ۹ الی ۱۷، پنجشنبه ۹ الی ۱۳',map:'https://maps.google.com/maps?cid=2924923186450942977'};
/* گروه‌ها و دسته‌های محصولات: [کلید، نام، تصویر، کلید محاسبه وزن، عکس‌های محموله] */
const GROUPS=[
 ['ورق فولادی',[['black','ورق سیاه','sheet','sheet',['yard','hall','plates','cut','coils2','sheettruck','chain','truck','flat','uncoil']],['galv','ورق گالوانیزه','galv','sheet',['galv','galvtruck']],['color','ورق رنگی','color','sheet',['blue']],['oil','ورق روغنی','oil','sheet',['uncoil','shear']],['inox','ورق استیل','inox','sheet',['coil']],['checker','ورق آجدار','sheet','sheet'],['pickled','ورق اسیدشویی','sheet','sheet'],['alloy','ورق آلیاژی','sheet','sheet'],['wear','ورق ضد سایش','sheet','sheet'],['deck','عرشه فولادی','sheet','']]],
 ['تیرآهن و هاش',[['ipe','تیرآهن','ipe','ipe',['beams','beams2','castel']],['heb','هاش','heb','heb']]],
 ['میلگرد',[['rebar','میلگرد آجدار','rebar','rebar',['bars']],['plain','میلگرد ساده','rebar','rebar'],['steelbar','میلگرد آلیاژی','rebar','rebar'],['coil','کلاف','rebar',''],['stirrup','خاموت','rebar',''],['bedbar','میلگرد بستر','rebar','']]],
 ['لوله فولادی',[['pipe','لوله سیاه','pipe','pipe'],['seamless','لوله مانیسمان','pipe','pipe',['seam','racks']],['spiral','لوله اسپیرال','pipe','pipe'],['scaffold','لوله داربست','pipe','pipe'],['galvpipe','لوله گالوانیزه','pipe','pipe'],['gaspipe','لوله گاز','pipe','pipe'],['indpipe','لوله درزدار صنعتی','pipe','pipe'],['furnpipe','لوله مبلی','pipe','pipe'],['casing','لوله جدار چاه','pipe','pipe'],['waterpipe','لوله آب','pipe','pipe']]],
 ['پروفیل',[['box','پروفیل ساختمانی','box','box',['stack','truckbox','pipes']],['indbox','پروفیل صنعتی','box','box',['stack']],['doorbox','پروفیل درب و پنجره','box','box'],['furnbox','پروفیل مبلی','box','box'],['galvbox','پروفیل گالوانیزه','box','box'],['inoxbox','پروفیل استیل','box','box'],['zbox','پروفیل زد','box','']]],
 ['نبشی، ناودانی و سپری',[['angle','نبشی','angle','angle'],['channel','ناودانی','channel','unp',['unpfork','unp']],['tee','سپری','angle','']]],
 ['صنایع مفتولی',[['mesh','مش فولادی','',''],['wire','سیم مفتول','',''],['rabitz','رابیتس','',''],['barbed','سیم خاردار','',''],['net','توری فلزی','','',['net']]]],
 ['سایر محصولات',[['panel','ساندویچ پانل','',''],['billet','شمش آهن و فولاد','','']]]];
/* قیمت‌ها از فایل prices.json خوانده می‌شود (به تومان، بدون ارزش افزوده). cats.<کلید دسته> = فهرست جدول‌ها؛
   هر جدول: n نام، u واحد سفارش، v محل تحویل، d تاریخ قیمت، o:1 یعنی قیمت خود شرکت، r ردیف‌ها: [سایز، حالت، قیمت، قیمت قبلی]
   قیمت 0 یعنی «تماس بگیرید». نسخه زیر فقط برای زمانی است که آن فایل در دسترس نباشد. */
const PRICES={cats:{}};
const U={"home": "/", "prices": "/prices/", "weight": "/weight/", "about": "/about/", "contact": "/contact/", "black": "/varagh-siah/", "galv": "/varagh-galvanize/", "color": "/varagh-rangi/", "oil": "/varagh-roghani/", "inox": "/varagh-steel/", "checker": "/varagh-ajdar/", "pickled": "/varagh-asid-shooyi/", "alloy": "/varagh-aliaji/", "wear": "/varagh-zed-sayesh/", "deck": "/arshe-fooladi/", "ipe": "/tirahan/", "heb": "/hash/", "rebar": "/milgerd-ajdar/", "plain": "/milgerd-sade/", "steelbar": "/milgerd-aliaji/", "coil": "/kalaf/", "stirrup": "/khamoot/", "bedbar": "/milgerd-bastar/", "pipe": "/loole-siah/", "seamless": "/loole-manisman/", "spiral": "/loole-spiral/", "scaffold": "/loole-darbast/", "galvpipe": "/loole-galvanize/", "gaspipe": "/loole-gaz/", "indpipe": "/loole-sanati/", "furnpipe": "/loole-mobli/", "casing": "/loole-jedar-chah/", "waterpipe": "/loole-ab/", "box": "/profil-sakhtemani/", "indbox": "/profil-sanati/", "doorbox": "/profil-dar-va-panjere/", "furnbox": "/profil-mobli/", "galvbox": "/profil-galvanize/", "inoxbox": "/profil-steel/", "zbox": "/profil-z/", "angle": "/nabshi/", "channel": "/navdani/", "tee": "/separi/", "mesh": "/mesh-fooladi/", "wire": "/sim-maftool/", "rabitz": "/rabits/", "barbed": "/sim-khardar/", "net": "/toori-felezi/", "panel": "/sandwich-panel/", "billet": "/shemsh/"};
/* ابعاد استاندارد مقاطع برای تصویر محاسبه وزن: سایز:[عرض بال، ضخامت جان، ضخامت بال] به میلی‌متر */
const DIM={
 ipe:{80:[46,3.8,5.2],100:[55,4.1,5.7],120:[64,4.4,6.3],140:[73,4.7,6.9],160:[82,5,7.4],180:[91,5.3,8],200:[100,5.6,8.5],220:[110,5.9,9.2],240:[120,6.2,9.8],270:[135,6.6,10.2],300:[150,7.1,10.7],330:[160,7.5,11.5],360:[170,8,12.7],400:[180,8.6,13.5]},
 heb:{100:[100,6,10],120:[120,6.5,11],140:[140,7,12],160:[160,8,13],180:[180,8.5,14],200:[200,9,15],220:[220,9.5,16],240:[240,10,17],260:[260,10,17.5],280:[280,10.5,18],300:[300,11,19]},
 /* ناودانی سنگین ایرانی: ابعاد مطابق GOST 8240؛ ناودانی سبک: ابعاد استاندارد ندارد و فقط برای شکل است */
 unph:{50:[32,4.4,7],65:[36,4.4,7.2],80:[40,4.5,7.4],100:[46,4.5,7.6],120:[52,4.8,7.8],140:[58,4.9,8.1],160:[64,5,8.4],180:[70,5.1,8.7],200:[76,5.2,9]},
 unpl:{50:[30,3.5,5],80:[36,3.5,5],100:[42,3.5,5.5],120:[46,3.8,6],140:[54,4.2,7],160:[62,4.7,7.8]},
 unp:{50:[38,5,7],65:[42,5.5,7.5],80:[45,6,8],100:[50,6,8.5],120:[55,7,9],140:[60,7,10],160:[65,7.5,10.5],180:[70,8,11],200:[75,8.5,11.5],220:[80,9,12.5],240:[85,9.5,13],260:[90,10,14],280:[95,10,15],300:[100,10,16]},
 hea:{100:[100,5,8,96],120:[120,5,8,114],140:[140,5.5,8.5,133],160:[160,6,9,152],180:[180,6,9.5,171],200:[200,6.5,10,190],220:[220,7,11,210],240:[240,7.5,12,230],260:[260,7.5,12.5,250],280:[280,8,13,270],300:[300,8.5,14,290]},
 tee:{30:[30,4,4],35:[35,4.5,4.5],40:[40,5,5],50:[50,6,6],60:[60,7,7],70:[70,8,8],80:[80,9,9],90:[90,10,10],100:[100,11,11],120:[120,13,13],140:[140,15,15]}};
/* وزن هر متر نبشی استاندارد: بال × ضخامت */
const ANG={'30x3':1.36,'40x4':2.42,'50x5':3.77,'60x6':5.42,'70x7':7.38,'80x8':9.63,'90x9':12.2,'100x10':15,'120x12':21.6,'150x15':33.8};
/* توضیحات پایین صفحه هر محصول: پاراگراف اول همیشه دیده می‌شود، بقیه بعد از «ادامه مطلب» */
const SHORT={
 galv:'ورق گالوانیزه، ورق فولادی با پوشش فلز روی است که در برابر زنگ‌زدگی و رطوبت مقاومت بالایی دارد. در کانال‌سازی، پوشش سقف و سوله، تابلوسازی و لوازم خانگی به کار می‌رود و معمولاً با عرض ۱۰۰۰ و ۱۲۵۰ میلی‌متر عرضه می‌گردد.',
 color:'ورق رنگی، ورق گالوانیزه‌ای است که با لایه رنگ پخته‌شده پوشش داده می‌شود و رنگ آن با کد RAL مشخص می‌گردد. در پوشش سقف و دیوار سوله، ساندویچ پانل و نمای ساختمان کاربرد دارد.',
 oil:'ورق روغنی حاصل نورد سرد است و سطحی صاف و ابعادی دقیق دارد. رده ST12 برای مصارف عمومی و رده ST14 برای کشش عمیق به کار می‌رود. در صنایع خودرو، لوازم خانگی و تولید لوله و پروفیل مصرف می‌گردد.',
 inox:'ورق استیل، فولادی با حداقل ده و نیم درصد کروم و مقاوم در برابر خوردگی است. رده‌های ۳۰۴ و ۳۱۶ در صنایع غذایی، دارویی و شیمیایی، و رده‌های ۳۰۹ و ۳۱۰ در دماهای بالا کاربرد دارند.',
 checker:'ورق آجدار دارای نقش برجسته بر روی سطح است و از لغزش جلوگیری می‌نماید. در کف‌سازی، پله، رمپ، سکوهای صنعتی و کف خودروهای باری به کار می‌رود.',
 pickled:'ورق اسیدشویی، ورق گرمی است که پوسته اکسیدی سطح آن با اسیدشویی برطرف شده است. سطح تمیز آن برای رنگ، پرس و جوش مناسب بوده و در قطعه‌سازی و صنایع خودرو مصرف می‌گردد.',
 alloy:'ورق‌های آلیاژی با رده‌های مشخص برای مصارف ویژه تولید می‌شوند. ST52 در سازه‌های پرمقاومت، A283 و A516 در مخازن، و CK45 در قطعات ماشین‌آلات به کار می‌رود. در سفارش این محصول، تعیین دقیق رده ضروری است.',
 wear:'ورق ضد سایش سختی بالایی دارد و در برابر ساییدگی و ضربه مقاوم است. در ماشین‌آلات معدنی و راه‌سازی، کمپرسی، قیف و سنگ‌شکن کاربرد دارد.',
 deck:'عرشه فولادی، ورق گالوانیزه فرم‌داده‌شده‌ای است که قالب ماندگار سقف‌های کامپوزیت محسوب می‌گردد و سرعت اجرای سقف را افزایش می‌دهد.',
 plain:'میلگرد ساده یا A1 سطحی صاف و شکل‌پذیری بالا دارد. در ساخت قطعات صنعتی، بولت، شفت، نرده و مصارف جوشکاری به کار می‌رود.',
 steelbar:'میلگرد آلیاژی با افزودن عناصری مانند کروم و مولیبدن تولید می‌شود و در ساخت شفت، چرخ‌دنده و قطعات تحت تنش کاربرد دارد.',
 coil:'کلاف، میلگردی است که به صورت حلقه پیوسته عرضه می‌گردد. نوع ساده در سایزهای ۵٫۵ و ۶٫۵ برای تولید مفتول، توری و پیچ و مهره، و نوع آجدار در سایزهای ۸ تا ۱۶ برای ساخت خاموت و شبکه‌های فولادی مصرف می‌شود. رده فولاد در کنار هر سایز درج شده است: رده‌های 1006 و 1008 نرم و مناسب کشش، و رده 3SP برای مصارف عمومی است. کلاف پیش از مصرف باید با دستگاه صاف و بریده شود؛ هزینه این کار را در مقایسه با میلگرد شاخه در نظر بگیرید.',
 stirrup:'خاموت، میلگرد خم‌شده‌ای است که آرماتورهای طولی تیر و ستون را در بر می‌گیرد و مقاومت برشی مقطع را تأمین می‌نماید.',
 bedbar:'میلگرد بستر، شبکه‌ای باریک و جوش‌شده است که میان رج‌های دیوار بنایی قرار می‌گیرد و انسجام و پایداری دیوار را افزایش می‌دهد.',
 spiral:'لوله اسپیرال با جوش مارپیچ از ورق نواری تولید می‌گردد و در قطرهای بالا، برای خطوط انتقال آب، شمع‌کوبی و سازه به کار می‌رود.',
 scaffold:'لوله داربست، لوله درزدار با قطر خارجی حدود ۴۸ میلی‌متر است که در شاخه ۶ متری عرضه می‌شود. وزن شاخه و ضخامت جداره، معیار اصلی انتخاب آن است.',
 galvpipe:'لوله گالوانیزه با پوشش روی در برابر خوردگی مقاوم است و در تأسیسات آب، گلخانه، نرده و سازه‌های فضای باز کاربرد دارد. سایزهای ½ تا ۵ اینچ با ضخامت ۲، ۲٫۵ و ۳ میلی‌متر در این صفحه درج شده است و طول هر شاخه ۶ متر است. قیمت بر اساس کیلوگرم اعلام می‌شود؛ بنابراین هزینه هر شاخه به وزن آن بستگی دارد. در زمان سفارش، افزون بر سایز و ضخامت، روش گالوانیزه و مقدار پوشش روی نیز باید مشخص شود، زیرا این دو مورد دوام لوله را در محیط مرطوب تعیین می‌کند.',
 gaspipe:'لوله گاز مطابق استانداردهای گازرسانی تولید و آزمایش می‌گردد و در شبکه گازرسانی ساختمان و صنعت به کار می‌رود.',
 indpipe:'لوله درزدار صنعتی با جوش مستقیم از ورق تولید می‌شود و در سازه‌های سبک، تأسیسات کم‌فشار و صنایع فلزی مصرف می‌گردد.',
 furnpipe:'لوله مبلی، لوله‌ای سبک با جداره نازک و سطح مناسب رنگ یا آبکاری است که در ساخت میز، صندلی، تخت، قفسه و دکوراسیون فلزی به کار می‌رود. سایز آن با قطر خارجی بر حسب میلی‌متر بیان می‌شود. قطرهای ۱۰ تا ۴۸ با ضخامت‌های مختلف در شاخه ۶ متری در این صفحه درج شده است و قیمت بر اساس کیلوگرم اعلام می‌گردد. ضخامت مناسب به وزن قابل تحمل، قطر لوله و شعاع خم بستگی دارد؛ لوله بسیار نازک در خم‌کاری ممکن است چروک شود.',
 casing:'لوله جدار چاه برای محافظت از دیواره چاه‌های آب و جلوگیری از ریزش آن استفاده می‌گردد. سایزهای ۶ تا ۱۶ اینچ در شاخه ۱۲ متری و بیشتر با ضخامت ۵ و ۶ میلی‌متر در این صفحه درج شده است. قطر لوله با توجه به قطر حفاری و پمپ، و ضخامت آن با توجه به عمق چاه و جنس زمین تعیین می‌شود. به دلیل وزن بالای هر شاخه، روش تخلیه و هزینه حمل نیز باید پیش از سفارش مشخص باشد.',
 waterpipe:'لوله آب برای انتقال آب در تأسیسات و خطوط آبرسانی به کار می‌رود و تحت آزمون فشار هیدرواستاتیک قرار می‌گیرد.',
 indbox:'پروفیل صنعتی، قوطی فولادی با ضخامت ۵ میلی‌متر و بالاتر است و در ستون، خرپا، سوله، ماشین‌آلات و سازه‌های سنگین به کار می‌رود.',
 doorbox:'پروفیل درب و پنجره با مقاطع ویژه برای ساخت چهارچوب، درب و پنجره فلزی تولید می‌گردد. مقطع سپری، لنگه‌دری، چهارچوبی و چهارچوب فرانسوی از انواع متداول آن است. ضخامت‌های ۲ و ۲٫۵ میلی‌متر در این صفحه درج شده و طول شاخه، بسته به مقطع، ۶ یا ۶٫۶ متر است. در زمان تحویل، ضخامت واقعی، مستقیم بودن شاخه و نبود پیچش باید کنترل شود، زیرا تاب شاخه موجب گونیا نشدن چهارچوب می‌گردد.',
 furnbox:'پروفیل مبلی، قوطی سبک با ضخامت کم است که در مبلمان، قفسه و مصنوعات فلزی کاربرد دارد.',
 galvbox:'پروفیل گالوانیزه به دلیل پوشش روی، در محیط‌های مرطوب و فضای باز دوام بالایی دارد. در زیرسازی نما، گلخانه و نرده به کار می‌رود. ابعاد رایج از ۲۰ × ۲۰ تا ۱۰۰ × ۱۰۰، با ضخامت ۲ تا ۴ میلی‌متر و شاخه ۶ متری در این صفحه درج شده است. سطح تخت قوطی، اتصال ستون و قاب را نسبت به لوله آسان‌تر می‌سازد. محل برش و جوش باید با رنگ غنی از روی ترمیم شود تا زنگ‌زدگی از آن نقطه آغاز نگردد. ضخامت ورق و مقدار پوشش روی، دو معیار اصلی مقایسه قیمت این محصول است.',
 inoxbox:'پروفیل استیل، قوطی ضد زنگ با سطح براق یا مات است که در نرده، تجهیزات صنایع غذایی و دکوراسیون استفاده می‌شود.',
 zbox:'پروفیل زد، مقطع سرد نوردشده‌ای است که به عنوان لاپه در سقف و دیوار سوله به کار می‌رود و وزن سازه را کاهش می‌دهد. سایز آن، ارتفاع جان بر حسب سانتی‌متر است و سایزهای ۱۴ تا ۲۲ با ضخامت ۲٫۵ و ۳ میلی‌متر در این صفحه درج شده است. لبه‌های برگشته، مقاومت بال را در برابر کمانش افزایش می‌دهد و شکل مقطع، هم‌پوشانی دو قطعه را روی تکیه‌گاه ممکن می‌سازد. سایز و فاصله اجرا باید مطابق نقشه محاسباتی انتخاب گردد.',
 tee:'سپری، مقطعی به شکل T است که با نورد گرم تولید می‌شود و در ساخت قاب، سقف‌های سبک، گلخانه، نگهدارنده شیشه و تقویت ورق کاربرد دارد. عدد سایز، عرض بال و ارتفاع مقطع را به سانتی‌متر نشان می‌دهد. سایزهای ۳ تا ۶ در شاخه ۶ متری در این صفحه درج شده است و قیمت بر اساس کیلوگرم اعلام می‌شود. این محصول با پروفیل سپری که مقطعی توخالی برای در و پنجره است، تفاوت دارد؛ نوع موردنظر را هنگام سفارش مشخص فرمایید.',
 mesh:'مش فولادی، شبکه‌ای از میلگردهای جوش‌شده با فواصل منظم است که اجرای آرماتوربندی کف، سقف و دیوار را تسریع می‌نماید.',
 wire:'سیم مفتول از کشش کلاف تولید می‌گردد و در آرماتوربندی، بسته‌بندی، توری‌بافی و صنایع فلزی مصرف می‌شود. انواع سیاه، گالوانیزه، مسوار و اسیدشویی با قیمت روز در این صفحه درج شده است. سیم مفتول استیل (ضد زنگ) در گریدهای ۳۰۴ و ۳۱۶ نیز تأمین می‌گردد و قیمت آن بر اساس گرید، قطر و مقدار، به صورت تلفنی اعلام می‌شود.',
 rabitz:'رابیتس، ورق مشبک فولادی است که به عنوان زیرساز گچ و سیمان در سقف کاذب و دیوار به کار می‌رود.',
 barbed:'سیم خاردار برای حصارکشی و تأمین امنیت محوطه‌های صنعتی، کشاورزی و مرزی استفاده می‌گردد.',
 net:'توری فلزی از بافت یا جوش مفتول تولید می‌شود و در حصارکشی، سرند و محافظ‌سازی کاربرد دارد.',
 panel:'ساندویچ پانل از دو لایه ورق رنگی و هسته عایق تشکیل می‌شود و در سقف و دیوار سوله، سردخانه و کانکس به کار می‌رود.',
 billet:'شمش فولادی، ماده اولیه نورد انواع میلگرد، تیرآهن، نبشی و سایر مقاطع طویل است.'
};
const ABOUT={
 black:['ورق سیاه، محصول نورد گرم تختال فولادی است و رنگ تیره آن از پوسته اکسیدی سطح ناشی می‌شود. این ورق از پرمصرف‌ترین محصولات تخت در سازه و صنعت است و در ساخت تیرورق، ستون، مخزن، شاسی، لوله و پروفیل، پله و قطعات فلزی به کار می‌رود.',
  'ورق سیاه با ضخامت، عرض و رده فولاد معرفی می‌گردد. ضخامت‌های پایین بیشتر به صورت رول با عرض ۱۰۰۰، ۱۲۵۰ و ۱۵۰۰ میلی‌متر، و ضخامت‌های بالاتر به صورت برگ فابریک یا شیت عرضه می‌شود. رده ST37 برای مصارف عمومی و رده ST52 برای سازه‌هایی با مقاومت بالاتر مناسب است. قیمت بر اساس کیلوگرم اعلام می‌شود و وزن هر متر مربع، حاصل‌ضرب ضخامت (میلی‌متر) در ۷٫۸۵ کیلوگرم است.',
  'در جدول‌های این صفحه، قیمت ورق سیاه فولاد مبارکه، اکسین اهواز، کاویان، گیلان، سبا و سایر تولیدکنندگان به تفکیک ضخامت و ابعاد درج شده است. در زمان تحویل، ضخامت در چند نقطه، صاف بودن برگ، نبود پوسته‌شدن و زنگ‌زدگی عمیق، و مطابقت شماره ذوب با گواهی کیفیت بررسی شود.'],
 rebar:['میلگرد، مقطعی فولادی با سطح مقطع دایره‌ای است که به دو صورت ساده و آجدار تولید می‌گردد. این محصول وظیفه تحمل نیروهای کششی در بتن را بر عهده دارد و در اجرای فونداسیون، ستون، تیر، سقف و دیوار برشی به کار می‌رود. آج روی سطح، پیوستگی میلگرد با بتن را افزایش می‌دهد.',
  'میلگردها بر اساس استاندارد ملی ایران به شماره ۳۱۳۲ رده‌بندی می‌شوند. رده A1 ساده و شکل‌پذیر، رده A2 دارای آج مارپیچ و مناسب خاموت، و رده A3 دارای آج جناقی و متداول‌ترین گزینه برای میلگردهای اصلی سازه است. رده A4 نیز در سازه‌های با بار سنگین کاربرد دارد. سایزهای رایج از ۸ الی ۳۲ میلی‌متر بوده و طول استاندارد هر شاخه ۱۲ متر می‌باشد.',
  'از تولیدکنندگان شناخته‌شده میلگرد در ایران می‌توان به ذوب‌آهن اصفهان، فولاد خراسان (نیشابور)، فولاد آذربایجان (میانه)، ظفر بناب، شاهین بناب و امیرکبیر خزر اشاره نمود. در انتخاب میلگرد، انطباق رده و سایز با نقشه‌های سازه و وجود علامت کارخانه بر روی شاخه شایان توجه است.'],
 ipe:['تیرآهن، مقطعی فولادی به شکل I است که به روش نورد گرم تولید می‌گردد و از یک جان عمودی و دو بال موازی تشکیل شده است. این مقطع مقاومت بالایی در برابر خمش دارد و از ارکان اصلی اسکلت‌های فلزی به شمار می‌آید. در اجرای تیرهای اصلی و فرعی، سقف، سوله و پل کاربرد گسترده‌ای دارد.',
  'سایز تیرآهن بیانگر ارتفاع آن بر حسب سانتی‌متر است؛ برای نمونه، تیرآهن ۱۸ دارای ارتفاع ۱۸۰ میلی‌متر می‌باشد. نوع IPE با بال‌های موازی، متداول‌ترین نوع در بازار ایران است و معمولاً از فولاد ST37 و در شاخه‌های ۱۲ متری عرضه می‌گردد. وزن شاخه در تولید کارخانه‌های مختلف می‌تواند اندکی متفاوت باشد.',
  'ذوب‌آهن اصفهان، نورد فولاد یزد، فولاد البرز ایرانیان (فایکو)، ناب تبریز، ظفر بناب و آریان فولاد از تولیدکنندگان شناخته‌شده تیرآهن در کشور هستند. محصولات ذوب‌آهن اصفهان با نشان ESCO بر روی مقطع شناسایی می‌شوند.'],
 heb:['هاش یا تیرآهن بال‌پهن، مقطعی به شکل H است که در آن عرض بال با ارتفاع مقطع برابر یا نزدیک به آن می‌باشد. این تناسب موجب می‌شود مقطع در هر دو جهت عملکرد مناسبی داشته باشد. از این رو، هاش انتخابی متداول برای ستون‌ها، پایه پل‌ها و سازه‌های صنعتی با بار سنگین است.',
  'هاش در سه گروه سبک (HEA)، سنگین (HEB) و فوق‌سنگین (HEM) تولید می‌گردد که تفاوت آن‌ها در ضخامت جان و بال است. وزن‌های مندرج در این صفحه مربوط به نوع HEB می‌باشد. طول استاندارد هر شاخه ۱۲ متر بوده و سایز ۲۰، ارتفاع و عرض بال ۲۰۰ میلی‌متر دارد.',
  'ذوب‌آهن اصفهان تولیدکننده اصلی هاش در ایران است و بخشی از نیاز بازار، به‌ویژه در سایزهای بالا، از محل واردات تأمین می‌گردد. در زمان سفارش، تعیین دقیق نوع سبک یا سنگین ضروری است، زیرا در وزن و قیمت نهایی اثر مستقیم دارد.'],
 sheet:['ورق فولادی، محصولی تخت است که از نورد تختال به دست می‌آید و به صورت رول یا برگ عرضه می‌گردد. ورق سیاه، روغنی، گالوانیزه و استیل، انواع اصلی آن هستند. این محصول در ساخت مخازن، تیرورق، بدنه ماشین‌آلات، صنایع خودرو، لوازم خانگی و پوشش سازه‌ها به کار می‌رود.',
  'ورق سیاه با نورد گرم تولید می‌شود و گزینه متداول در سازه و مخزن است. ورق روغنی حاصل نورد سرد بوده و سطحی صاف و دقیق دارد. ورق گالوانیزه با پوشش روی، در برابر زنگ‌زدگی مقاوم است و ورق استیل در صنایع غذایی، دارویی و شیمیایی کاربرد دارد. رده ST37 برای مصارف عمومی و رده ST52 برای سازه‌های با مقاومت بالاتر به کار می‌رود.',
  'فولاد مبارکه اصفهان بزرگ‌ترین تولیدکننده ورق در کشور است. فولاد اکسین خوزستان و فولاد کاویان در زمینه ورق‌های ضخیم، و فولاد گیلان در زمینه ورق سیاه فعالیت دارند. عرضه ورق به صورت برگی، ظرفیتی و برش مطابق ابعاد درخواستی انجام می‌پذیرد.'],
 box:['پروفیل یا قوطی، مقطعی توخالی با سطح مقطع مربع یا مستطیل است که از شکل‌دهی و جوش نوار ورق فولادی تولید می‌گردد. وزن کم در کنار مقاومت مناسب، آن را به گزینه‌ای کارآمد تبدیل نموده است. در سازه‌های سبک، در و پنجره، نرده، شاسی و زیرسازی نما کاربرد دارد.',
  'پروفیل‌ها با ابعاد بیرونی و ضخامت جداره معرفی می‌شوند؛ برای نمونه، پروفیل ۴۰ × ۴۰ با ضخامت ۲ میلی‌متر. نوع ساختمانی با جداره نازک‌تر در نرده، در و پنجره، زیرسازی و سازه‌های سبک، و نوع صنعتی با ضخامت ۵ میلی‌متر و بالاتر در ستون، خرپا و سوله استفاده می‌گردد. طول استاندارد هر شاخه ۶ متر است.',
  'پروفیل ساوه، سپنتا، کیهان و فولاد علویجه از تولیدکنندگان شناخته‌شده این محصول در ایران هستند. کنترل ضخامت واقعی جداره، یکنواختی درز جوش و مستقیم بودن شاخه‌ها، از نکات مهم در زمان تحویل بار می‌باشد.'],
 angle:['نبشی، مقطعی فولادی به شکل L است که از دو بال عمود بر هم تشکیل می‌گردد. نبشی بال مساوی، متداول‌ترین نوع آن در بازار است. این محصول در اتصال تیر به ستون، مهاربند، خرپا، دکل‌های انتقال نیرو، قاب‌سازی و مهار دیوار و نما به کار می‌رود.',
  'نبشی با عرض بال و ضخامت معرفی می‌شود؛ برای نمونه، نبشی ۵۰ × ۵۰ × ۵ دارای بال ۵۰ و ضخامت ۵ میلی‌متر است. نبشی فابریک با نورد گرم و نبشی پرسی از خم‌کاری ورق تولید می‌گردد. نوع فابریک به دلیل یکپارچگی گوشه، در اتصالات سازه‌ای ترجیح داده می‌شود. طول رایج هر شاخه ۶ متر است.',
  'ناب تبریز، شکفته مشهد، ذوب‌آهن اصفهان، فولاد کوهپایه و آریان فولاد از تولیدکنندگان شناخته‌شده نبشی در کشور هستند. یکنواختی ضخامت و گونیا بودن دو بال، از معیارهای اصلی کیفیت این محصول به شمار می‌آید.'],
 channel:['ناودانی، مقطعی فولادی به شکل U است که از یک جان و دو بال هم‌جهت تشکیل شده و به روش نورد گرم تولید می‌گردد. پشت صاف این مقطع، اتصال آن به سایر اعضا را آسان می‌سازد. در ساخت شاسی، پله، مهاربند، ستون‌های مرکب، قاب و سازه‌های صنعتی کاربرد دارد.',
  'سایز ناودانی بیانگر ارتفاع جان بر حسب سانتی‌متر است؛ برای نمونه، ناودانی ۱۰ دارای ارتفاع ۱۰۰ میلی‌متر می‌باشد. نوع متداول آن UNP با بال‌های شیب‌دار است و در دو گروه سبک و سنگین عرضه می‌گردد. وزن‌های مندرج در این صفحه بر اساس ابعاد استاندارد UNP و شاخه ۶ متری است.',
  'ناب تبریز، شکفته مشهد، فولاد البرز ایرانیان (فایکو)، فولاد کوهپایه و صبا فولاد منظومه از تولیدکنندگان شناخته‌شده ناودانی در ایران هستند. در زمان سفارش، تعیین نوع سبک یا سنگین توصیه می‌گردد، زیرا وزن شاخه در این دو گروه متفاوت است.'],
 pipe:['لوله فولادی، مقطعی توخالی با سطح مقطع دایره‌ای است که به دو صورت درزدار و بدون درز تولید می‌گردد. لوله بدون درز یا مانیسمان، به دلیل یکپارچگی جداره، تحمل فشار و دمای بالایی دارد. در انتقال نفت، گاز، آب و بخار، تأسیسات و سازه‌های فلزی به کار می‌رود.',
  'لوله با قطر اسمی بر حسب اینچ و رده ضخامت معرفی می‌شود. رده ۴۰ متداول‌ترین رده در بازار است و رده ۸۰ با جداره ضخیم‌تر، برای فشارهای بالاتر استفاده می‌گردد. ابعاد لوله مانیسمان بر اساس استاندارد ASME B36.10 و جنس آن معمولاً مطابق ASTM A106 یا API 5L تعیین می‌شود. طول رایج هر شاخه ۶ متر است.',
  'لوله‌های دقیق کاوه ایرانیان، لوله و نورد اهواز و گروه ملی صنعتی فولاد ایران از تولیدکنندگان لوله مانیسمان، و سپنتا، پروفیل ساوه و لوله‌سازی اهواز از تولیدکنندگان لوله درزدار در کشور هستند. بخشی از سایزهای بالا نیز از محل واردات تأمین می‌گردد.']
};
/* ============================================================ */
const IMG={"w_angle": "/img/w-angle.webp", "w_box": "/img/w-box.webp", "w_channel": "/img/w-channel.webp", "w_color": "/img/w-color.webp", "w_galv": "/img/w-galv.webp", "w_heb": "/img/w-heb.webp", "w_inox": "/img/w-inox.webp", "w_ipe": "/img/w-ipe.webp", "w_oil": "/img/w-oil.webp", "w_pipe": "/img/w-pipe.webp", "w_rebar": "/img/w-rebar.webp", "w_sheet": "/img/w-sheet.webp", "z_bars": "/img/z-bars.webp", "z_blue": "/img/z-blue.webp", "z_chain": "/img/z-chain.webp", "z_coil": "/img/z-coil.webp", "z_coils2": "/img/z-coils2.webp", "z_galv": "/img/z-galv.webp", "z_hall": "/img/z-hall.webp", "z_pipes": "/img/z-pipes.jpg", "z_racks": "/img/z-racks.webp", "z_shear": "/img/z-shear.webp", "z_stack": "/img/z-stack.webp", "z_truckbox": "/img/z-truckbox.webp", "z_uncoil": "/img/z-uncoil.webp", "z_unp": "/img/z-unp.webp", "clip": "/img/clip.mp4", "z_yard": "/img/z-yard.webp", "z_flat": "/img/z-flat.webp", "z_galvtruck": "/img/z-galvtruck.webp", "z_unpfork": "/img/z-unpfork.webp", "z_plates": "/img/z-plates.webp", "z_truck": "/img/z-truck.webp", "z_beams": "/img/z-beams.webp", "z_beams2": "/img/z-beams2.webp", "z_castel": "/img/z-castel.webp", "z_net": "/img/z-net.webp", "z_seam": "/img/z-seam.webp", "z_sheettruck": "/img/z-sheettruck.webp", "z_cut": "/img/z-cut.webp"};
{
const $=i=>document.getElementById(i)||document.createElement('div'),PG=document.body.dataset.pg,nf=(n,d=0)=>n.toLocaleString('fa-IR',{maximumFractionDigits:d});
const en=s=>String(s).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[٫\/]/g,'.').replace(/[٬,\s]/g,'');
const num=s=>{const n=parseFloat(en(s));return n>0&&isFinite(n)?n:0},esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const cl=v=>typeof v==='string'?v.replace(/[<>&"'`|]/g,''):Array.isArray(v)?v.map(cl):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,cl(b)])):v;
const PRODUCTS={};GROUPS.forEach(([gn,l],gi)=>l.forEach(([k,n,im,c,s])=>PRODUCTS[k]={n,gi,gn,im,c:{black:'sheet',channel:'unp'}[k]||k,s:s||[],l:[]}));
const okT=l=>Array.isArray(l)&&l.length&&l.every(g=>g&&typeof g.n==='string'&&Array.isArray(g.r)&&g.r.every(q=>Array.isArray(q)&&typeof q[2]==='number'&&q[2]>=0&&typeof q[0]==='string'));
/* قیمتی که بیش از ۴۵ روز به‌روز نشده باشد، نمایش داده نمی‌شود و استعلامی است */
const MO=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'],jd=(y,m,q)=>y*365.2422+(m<7?(m-1)*31:186+(m-7)*30)+q,NOW=(()=>{try{const o={};new Intl.DateTimeFormat('en-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric',timeZone:'Asia/Tehran'}).formatToParts(new Date()).forEach(p=>o[p.type]=parseInt(p.value));return jd(o.year,o.month,o.day)||0}catch(e){return 0}})();
const fresh=g=>{const l=[...en(g.d).matchAll(/([0-9]+)([^0-9:؛]+)([0-9]{4})/g)].map(m=>MO.indexOf(m[2])<0?NOW:jd(+m[3],MO.indexOf(m[2])+1,+m[1]));return NOW&&l.length&&NOW-Math.max(...l)>45?{...g,d:'',r:g.r.map(r=>[r[0],r[1],0])}:g};
const setP=d=>{for(const k in PRODUCTS)if(okT(d?.cats?.[k]))PRODUCTS[k].l=cl(d.cats[k]).map(g=>fresh({u:'',v:'',d:'',...g}))};
setP(PRICES);
const pic=im=>!im?'':im.startsWith('z_')?IMG[im]:IMG['w_'+im];
$('grid').innerHTML=['rebar','ipe','black','color','galv','oil','inox','box','angle','channel','seamless','heb'].map(k=>{const x=PRODUCTS[k];return`<a href="${U[k]}">${x.n}<img src="${pic(x.im)}" alt="${x.n}" width="640" height="480" loading="lazy"></a>`}).join('');
$('mg').innerHTML=GROUPS.map(([g,l])=>`<div><b>${g}</b>${l.map(([k,n])=>`<a href="${U[k]}">${n}</a>`).join('')}</div>`).join('');
$('fq').innerHTML='<h3>محصولات پرتقاضا</h3><div>'+['rebar','ipe','heb','black','galv','oil','inox','color','box','seamless','angle','channel'].map(k=>`<a href="${U[k]}">قیمت ${PRODUCTS[k].n}</a>`).join('')+'</div>';
$('abi').src=IMG.z_yard;
const mega=o=>{$('mega').hidden=!o;$('mo').setAttribute('aria-expanded',o);$('mb2').setAttribute('aria-expanded',o)};
$('mo').onclick=$('mb2').onclick=()=>mega($('mega').hidden);
document.addEventListener('click',e=>{if(!$('mega').hidden&&(e.target.closest('#mega a')||!e.target.closest('header')))mega(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')mega(false)});
$('tt').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('h2').src=IMG.z_coils2;$('h3').src=IMG.z_pipes;
$('still').onclick=()=>{const s=$('shot').classList.toggle('still'),hv=$('hv');s?hv.pause():hv.play();$('still').textContent=s?'▶':'❚❚';$('still').setAttribute('aria-label',s?'ادامه حرکت تصاویر':'توقف حرکت تصاویر')};
const CAP={"yard": "انبار ورق سیاه", "hall": "رول ورق سیاه زیر جرثقیل", "plates": "بارگیری ورق ضخیم با لیفتراک", "coils2": "رول‌های ورق سیاه", "chain": "ورق فابریک مهارشده روی تریلی", "truck": "بارگیری ورق سیاه در کامیون", "flat": "بسته‌های ورق برش‌خورده", "uncoil": "باز کردن رول ورق", "beams": "حمل تیرآهن با تریلی", "beams2": "بسته‌های تیرآهن روی تریلی", "castel": "تیرآهن لانه‌زنبوری", "net": "توری فلزی پرسی", "seam": "لوله مانیسمان ضخیم", "sheettruck": "حمل ورق با تریلی", "cut": "ورق سیاه کنار دستگاه برش", "galv": "رول ورق گالوانیزه در انبار", "galvtruck": "حمل رول ورق گالوانیزه با تریلی", "unpfork": "بارگیری ناودانی با لیفتراک", "unp": "شاخه‌های ناودانی", "stack": "بسته‌های پروفیل در انبار", "truckbox": "حمل پروفیل با تریلی", "racks": "لوله در قفسه انبار", "blue": "رول ورق رنگی بسته‌بندی‌شده"},slides=(l,name)=>l.length?`<div class="sl"><div class="tr${l.length>1?'':' one'}" tabindex="0" aria-label="عکس‌های ${name}">${l.map(i=>i==='clip'?`<video src="${IMG.clip}" autoplay muted loop playsinline preload="none"></video>`:`<img src="${IMG['z_'+i]}" alt="${CAP[i]||name} - آهن استیل درنیکا" loading="lazy">`).join('')}</div>${l.length>1?'<div class="ar"><button type="button" data-d="-1" aria-label="عکس قبلی">→</button><button type="button" data-d="1" aria-label="عکس بعدی">←</button></div>':''}</div>`:'';
function slide(box,d){const t=box.querySelector('.tr'),a=[...t.children],m=t.getBoundingClientRect(),c=m.left+m.width/2;
 let b=0,q=1e9;a.forEach((e,i)=>{const r=e.getBoundingClientRect(),x=Math.abs(r.left+r.width/2-c);if(x<q){q=x;b=i}});
 const e=a[(b+d+a.length)%a.length].getBoundingClientRect();t.scrollBy({left:e.left+e.width/2-c,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
document.addEventListener('click',e=>{const b=e.target.closest('.ar button');if(b)slide(b.closest('.sl'),+b.dataset.d)});
document.addEventListener('keydown',e=>{if(e.target.classList?.contains('tr')&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();slide(e.target.closest('.sl'),e.key==='ArrowLeft'?1:-1)}});
let von=false;
const fit=(p,on)=>Math.round(VAT.included?(on?p:p/(1+VAT.rate/100)):(on?p*(1+VAT.rate/100):p));
const pr=p=>nf(fit(p,von)),bare=s=>String(s).replace(/[\u2066-\u2069]/g,'');
const sp=s=>bare(s).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ').replace(/٫/g,'.').replace(/ثبت سفارش/g,'');
const hit=(q,s)=>{const a=sp(q).toLowerCase().trim().split(/[ *×x]+/).filter(Boolean),b=sp(s).toLowerCase(),n=b.split(/[^0-9.]+/);return a.every(m=>/^[\d.]+$/.test(m)?n.includes(m):b.includes(m))};
const chg=(a,b)=>!a?'':!b||a===b?'<span class="ch">بدون نوسان</span>':`<span class="ch ${a>b?'u':'d'}">${a>b?'▲':'▼'} ${nf(Math.abs(a-b)/b*100,1)}٪</span>`;
const un=g=>g.u==='شاخه'?'هر شاخه':'هر کیلوگرم';
const cnt=x=>x.l.reduce((a,g)=>a+g.r.length,0);
function table(g,k,gi){
 return `<section class="pc" data-g="${gi}"><header><div><h2>${g.n}</h2><small>${[g.d&&'به‌روزرسانی: '+g.d,!g.r.some(q=>q[2])?'':g.o?'قیمت اعلامی شرکت':'قیمت مرجع بازار'].filter(Boolean).join('؛ ')}</small></div><button type="button" class="xb" data-xl="${k}" data-gi="${gi}">دریافت اکسل</button></header><table><thead><tr><th>عنوان محصول</th><th class="c3">سایز</th><th class="c3">حالت</th><th class="c3">واحد سفارش</th><th class="c3">محل تحویل</th><th>قیمت (تومان)</th><th class="c3">نوسان</th><th>خرید</th></tr></thead><tbody>${g.r.map((r,ri)=>`<tr data-s="${bare(r[0])} ${r[1]}"><td>${g.n} ${r[0]}<span class="mt">${[r[1],un(g),g.v].filter(Boolean).join('، ')}</span></td><td class="c3">${r[0]}</td><td class="c3">${r[1]||'—'}</td><td class="c3">${g.u||'—'}</td><td class="c3">${g.v||'—'}</td><td class="mc">${r[2]?`<span class="pz" data-p="${r[2]}">${pr(r[2])}</span>${r[3]&&r[3]!==r[2]?chg(r[2],r[3]):''}`:'<span class="ask">تماس بگیرید</span>'}</td><td class="c3">${chg(r[2],r[3])}</td><td><button type="button" class="or" data-o="${k}|${gi}|${ri}">ثبت سفارش</button></td></tr>`).join('')}</tbody></table></section>`}
document.addEventListener('change',e=>{const c=e.target;
 if(c.classList.contains('vat')){von=c.checked;document.querySelectorAll('[data-p]').forEach(s=>s.textContent=pr(+s.dataset.p))}
 if(c.id==='gs')flt()});
document.addEventListener('input',e=>{if(e.target.id==='fs')flt()});
function flt(){const g=$('gs')?.value||'',q=$('fs').value;let n=0;$('v-product').querySelectorAll('.pc').forEach(b=>{const ok=!g||b.dataset.g===g;let m=0;b.querySelectorAll('tbody tr').forEach(r=>{const h=ok&&hit(q,r.dataset.s);r.hidden=!h;m+=h});b.hidden=!m;n+=m});$('nf').hidden=n>0}
/* ---- ثبت سفارش ---- */
let otx='';
document.addEventListener('click',e=>{const b=e.target.closest('[data-o]'),d=$('od');
 if(b){const[k,i,z]=b.dataset.o.split('|'),x=PRODUCTS[k],g=x.l[i],row=g?g.r[z]:[0,0,0],n=g?g.n+' '+row[0]+(row[1]?'، '+row[1]:''):(b.closest('tr')?.cells[0].firstChild.textContent||x.n);
  const u=g?un(g):'';
  otx=bare(n)+(row[2]?`، ${u} ${pr(row[2])} تومان ${von?'با':'بدون'} احتساب ارزش افزوده`:'، استعلام قیمت');
  $('odn').textContent=n;$('odp').textContent=row[2]?`${u}: ${pr(row[2])} تومان، ${von?'با':'بدون'} احتساب ارزش افزوده`:'قیمت این محصول با تماس اعلام می‌گردد.';
  $('oda').innerHTML=(INFO.whatsapp?`<a href="https://wa.me/${en(INFO.whatsapp).replace(/^0/,'98')}?text=${encodeURIComponent(otx)}" target="_blank" rel="noopener">ارسال سفارش در واتساپ</a>`:'')+`<a href="tel:${INFO.phone}">تماس با واحد فروش: &nbsp;<bdi dir="ltr">۰۲۱-۹۲۰۰۱۳۴۱</bdi></a><button type="button" id="cp">کپی مشخصات سفارش</button>`;
  d.showModal()}
 else if(e.target.tagName==='DIALOG'||e.target.closest('[data-x]'))e.target.closest('dialog').close();
 else if(e.target.id==='cp')Promise.resolve().then(()=>navigator.clipboard.writeText(otx)).then(()=>$('cp').textContent='کپی شد',()=>$('cp').textContent=otx)});
/* ---- خروجی اکسل (xlsx واقعی، بدون نیاز به اینترنت) ---- */
function xlsx(keys,only){
 const X=s=>bare(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),C=i=>String.fromCharCode(65+i);
 const S=(v,s,i,r)=>`<c r="${C(i)}${r}" s="${s}" t="inlineStr"><is><t>${X(v)}</t></is></c>`,N=(v,s,i,r)=>`<c r="${C(i)}${r}" s="${s}"><v>${v}</v></c>`;
 const H=['دسته','عنوان محصول','سایز','حالت','واحد سفارش','محل تحویل','قیمت بدون ارزش افزوده (تومان)','ارزش افزوده (تومان)','قیمت با ارزش افزوده (تومان)','تاریخ قیمت','نوع قیمت'];
 const day=new Date().toLocaleDateString('fa-IR-u-ca-persian',{year:'numeric',month:'long',day:'numeric'});let n=3;
 const rows=[`<row r="1" ht="30" customHeight="1">${S('لیست قیمت آهن استیل درنیکا، تلفن ۰۲۱۹۲۰۰۱۳۴۱، تاریخ دریافت: '+day,1,0,1)}</row>`,`<row r="3" ht="26" customHeight="1">${H.map((h,i)=>S(h,2,i,3)).join('')}</row>`];
 for(const k of keys)PRODUCTS[k].l.forEach((g,gi)=>{if(only!=null&&gi!==only)return;for(const q of g.r){n++;const a=q[2]&&fit(q[2],false),b=q[2]&&fit(q[2],true);
  rows.push(`<row r="${n}">`+[PRODUCTS[k].n,g.n,q[0],q[1],g.u,g.v].map((v,i)=>S(v,0,i,n)).join('')+(q[2]?N(a,3,6,n)+N(b-a,3,7,n)+N(b,3,8,n):S('تماس بگیرید',0,6,n)+S('',0,7,n)+S('تماس بگیرید',0,8,n))+S(g.d,0,9,n)+S(q[2]?(g.o?'اعلام شرکت':'مرجع بازار'):'',0,10,n)+'</row>')}});
 const ns='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"',hd='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',o='http://schemas.openxmlformats.org/',R=o+'officeDocument/2006/relationships';
 const f={'[Content_Types].xml':`${hd}<Types xmlns="${o}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
 '_rels/.rels':`${hd}<Relationships xmlns="${o}package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
 'xl/workbook.xml':`${hd}<workbook ${ns} xmlns:r="${R}"><sheets><sheet name="لیست قیمت" sheetId="1" r:id="rId1"/></sheets></workbook>`,
 'xl/_rels/workbook.xml.rels':`${hd}<Relationships xmlns="${o}package/2006/relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/></Relationships>`,
 'xl/styles.xml':`${hd}<styleSheet ${ns}><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.0"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Tahoma"/></font><font><b/><sz val="13"/><color rgb="FF1D256E"/><name val="Tahoma"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Tahoma"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1D256E"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="5"><xf applyAlignment="1"><alignment horizontal="right" readingOrder="2"/></xf><xf fontId="1" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="center" readingOrder="2"/></xf><xf fontId="2" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" readingOrder="2"/></xf><xf numFmtId="3" applyNumberFormat="1"/><xf numFmtId="164" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
 'xl/worksheets/sheet1.xml':`${hd}<worksheet ${ns}><sheetViews><sheetView rightToLeft="1" workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${[20,34,24,14,14,16,32,22,32,34,16].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.join('')}</sheetData><autoFilter ref="A3:K${n}"/><mergeCells count="1"><mergeCell ref="A1:K1"/></mergeCells></worksheet>`};
 const T8=new TextEncoder(),tab=Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=i&1?0xEDB88320^i>>>1:i>>>1;return i>>>0}),crc=b=>{let c=~0;for(const x of b)c=tab[(c^x)&255]^c>>>8;return~c>>>0};
 const out=[],cd=[];let at=0,cn=0;const le=(...a)=>{const b=[];for(const[v,s]of a)for(let i=0;i<s;i++)b.push(v>>>8*i&255);return new Uint8Array(b)};
 for(const[name,s]of Object.entries(f)){const nm=T8.encode(name),d=T8.encode(s),h=[[20,2],[2048,2],[0,2],[0,2],[33,2],[crc(d),4],[d.length,4],[d.length,4],[nm.length,2],[0,2]];
  out.push(le([0x04034b50,4],...h),nm,d);cd.push(le([0x02014b50,4],[20,2],...h,[0,2],[0,2],[0,2],[0,4],[at,4]),nm);at+=30+nm.length+d.length;cn++}
 const z=cd.reduce((a,b)=>a+b.length,0);
 return new Blob([...out,...cd,le([0x06054b50,4],[0,2],[0,2],[cn,2],[cn,2],[z,4],[at,4],[0,2])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const dl=window.claude?.use?window.claude.use('downloads').catch(()=>null):null;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-xl]');if(!b)return;const k=b.dataset.xl,data=xlsx(k?[k]:Object.keys(PRODUCTS),b.dataset.gi?+b.dataset.gi:null),lab=b.dataset.lab||(b.dataset.lab=b.textContent),filename=`ahandornika-${k||'prices'}.xlsx`;
 const say=s=>{b.textContent=s;setTimeout(()=>b.textContent=lab,2600)};
 if(dl){const d=await Promise.race([dl,new Promise(r=>setTimeout(r,4000,null))]);if(!d)return say('در این پیش‌نمایش فعال نیست');try{await d.save({filename,data});say('فایل آماده شد')}catch(x){say('دریافت انجام نشد')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)});
/* ---- فهرست کل محصولات و جستجو ---- */
function prices(){$('pn').textContent=nf(Object.values(PRODUCTS).reduce((a,x)=>a+cnt(x),0))+' محصول در '+nf(Object.keys(PRODUCTS).length)+' دسته';
 $('gl').innerHTML=GROUPS.map(([g,l])=>`<section><h2>${g}</h2><div class="cp">${l.map(([k,n])=>`<a href="${U[k]}">${n}${cnt(PRODUCTS[k])?`<i>${nf(cnt(PRODUCTS[k]))}</i>`:''}</a>`).join('')}</div></section>`).join('')}
$('sb').onclick=()=>{$('sd').showModal();$('q').focus()};
$('q').oninput=()=>{const q=$('q').value;let h=[];if(sp(q).trim().length>1){for(const[k,x]of Object.entries(PRODUCTS)){if(hit(q,x.n))h.unshift(`<a href="${U[k]}"><b>${x.n}</b><small>مشاهده دسته</small></a>`);if(h.length<60)for(const g of x.l)for(const r of g.r)if(h.length<60&&hit(q,x.n+' '+g.n+' '+r[0]+' '+r[1]))h.push(`<a href="${U[k]}"><span>${g.n} ${r[0]}</span><small>${r[2]?pr(r[2])+' تومان':'تماس بگیرید'}</small></a>`)}if(!h.length)h=['<p>محصولی با این مشخصات یافت نشد.</p>']}$('sr').innerHTML=h.join('')};
$('sr').onclick=e=>{if(e.target.closest('a'))$('sd').close()};
const lat=s=>s.replace(/[A-Za-z][A-Za-z0-9 .]*[A-Za-z0-9]/g,'<bdi dir="ltr">$&</bdi>');
function about(k,x){const f={seamless:'pipe'}[k]||k,[a,...m]=ABOUT[f]||[SHORT[k]||ABOUT.pipe[0]];return `<section class="ds"><h2>درباره ${x.n}</h2><p>${lat(a)}</p>${m.length?`<div id="more" hidden>${m.map(p=>`<p>${lat(p)}</p>`).join('')}</div><button type="button" id="mb" aria-expanded="false" aria-controls="more">ادامه مطلب</button>`:''}</section>`}
document.addEventListener('click',e=>{if(e.target.id!=='mb')return;const o=$('more').hidden;$('more').hidden=!o;e.target.setAttribute('aria-expanded',o);e.target.textContent=o?'بستن متن':'ادامه مطلب'});
function product(k){const x=PRODUCTS[k],n=cnt(x);
 $('v-product').innerHTML=`<div class="gz"><div class="w"><p class="bc"><a href="/">صفحه اصلی</a><a href="/prices/">قیمت روز محصولات</a><span>قیمت ${x.n}</span></p><div class="hc"><div><h1>قیمت ${x.n}</h1><small>${n?nf(n)+' محصول':x.gn}</small></div>${x.im&&!x.im.startsWith('z_')?`<img src="${pic(x.im)}" alt="${x.n}">`:''}<div class="qk">${GROUPS[x.gi][1].map(([a,b])=>`<a href="${U[a]}"${a===k?' aria-current="page"':''}>قیمت ${b}</a>`).join('')}</div></div></div></div>
 <div class="w lay"><aside class="sd"><div class="cd"><p>جهت استعلام و ثبت سفارش</p><b>واحد فروش</b><a href="tel:${INFO.phone}"><bdi dir="ltr">۰۲۱-۹۲۰۰۱۳۴۱</bdi></a></div>${n?`<div class="fl"><label class="sw"><input type="checkbox" role="switch" class="vat"${von?' checked':''}>قیمت با احتساب ${nf(VAT.rate)}٪ ارزش افزوده</label>${x.l.length>1?`<label>انتخاب کارخانه<select id="gs"><option value="">همه موارد</option>${x.l.map((g,i)=>`<option value="${i}">${g.n}</option>`).join('')}</select></label>`:''}<label>فیلتر سایز<input id="fs" type="search" autocomplete="off" placeholder="مانند ۱۸"></label>${x.c?`<a href="/weight/" data-c="${x.c}">محاسبه وزن ${x.n}</a>`:''}</div>`:x.c?`<div class="fl"><a href="/weight/" data-c="${x.c}">محاسبه وزن ${x.n}</a></div>`:''}</aside>
 <div>${n?x.l.map((g,i)=>table(g,k,i)).join('')+'<p class="nt" id="nf" hidden>محصولی با این سایز یافت نشد.</p>':`<div class="emp"><h2>استعلام قیمت ${x.n}</h2><p class="nt" style="margin-top:8px">خواهشمند است جهت دریافت قیمت روز و ثبت سفارش، با واحد فروش تماس حاصل فرمایید.</p><button type="button" class="bt" data-o="${k}|0|0">ثبت سفارش</button></div>`}<p class="nt" style="margin-top:0">با توجه به نوسانات بازار، قیمت‌های مندرج صرفاً جهت اطلاع بوده و قیمت قطعی در پیش‌فاکتور رسمی اعلام می‌گردد.</p></div></div>${slides(x.s,x.n)}<div class="w">${about(k,x)}</div>`}
if(PG==='about')$('aboutsl').innerHTML=slides(['yard','beams','hall','plates','clip','seam','stack','galvtruck','beams2','truck','truckbox','unpfork','racks','galv'],'محموله‌های ارسالی');
const tel='<a href="tel:'+INFO.phone+'" dir="ltr">'+en(INFO.phone).replace(/^021/,'021-').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])+'</a>';
$('ct').innerHTML=[['تلفن',tel],['تلگرام',`<a href="https://t.me/${INFO.telegram}" dir="ltr" target="_blank" rel="noopener">@${INFO.telegram}</a>`],['اینستاگرام','<a href="https://www.instagram.com/ahandornika/" dir="ltr" target="_blank" rel="noopener">@ahandornika</a>'],['نشانی',esc(INFO.address)+(INFO.map?`<br><a class="lk" style="font-size:17px" href="${INFO.map}" target="_blank" rel="noopener">مشاهده موقعیت و مسیریابی</a>`:'')],['ساعات پاسخ‌گویی',esc(INFO.hours)]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
/* ---- محاسبه وزن ---- */
const T={ipe:{80:6,100:8.1,120:10.4,140:12.9,160:15.8,180:18.8,200:22.4,220:26.2,240:30.7,270:36.1,300:42.2,330:49.1,360:57.1,400:66.3},heb:{100:20.4,120:26.7,140:33.7,160:42.6,180:51.2,200:61.3,220:71.5,240:83.2,260:93,280:103,300:117},
 /* ناودانی سبک: وزن بازار ایران (وزن شاخه ۶ متری تقسیم بر ۶)؛ سنگین: GOST 8240 و کارخانه‌های داخلی؛ unp: هم‌وزن اروپا DIN 1026-1 */
 unpl:{50:23/6,80:28/6,100:39/6,120:49/6,140:65/6,160:80/6},
 unph:{50:4.84,65:5.9,80:7.05,100:8.59,120:10.4,140:12.3,160:14.2,180:16.3,200:18.4},
 unp:{50:5.59,65:7.09,80:8.64,100:10.6,120:13.4,140:16,160:18.8,180:22,200:25.3,220:29.4,240:33.2,260:37.9,280:41.8,300:46.2},rebar:{},
 hea:{100:16.7,120:19.9,140:24.7,160:30.4,180:35.5,200:42.3,220:50.5,240:60.3,260:68.2,280:76.4,300:88.3},
 tee:{30:1.77,35:2.33,40:2.96,50:4.44,60:6.23,70:8.32,80:10.7,90:13.4,100:16.4,120:23.2,140:31.3}},R=.00785;
for(const d of[8,10,12,14,16,18,20,22,25,28,32])T.rebar[d]=d*d*Math.PI/4*R;
const TK=['t','ضخامت (میلی‌متر)'],WD=['w','عرض (میلی‌متر)'],AR=d=>d*d*Math.PI/4*R;
/* ورق: ضخامت، عرض، طول */
const sh=(n,t,w,len,x)=>({n,dr:'sheet',f:[[...TK,t],[...WD,w]],len,q:2,unit:'برگ',kg:v=>v.t*v.w*R,...x});
/* لوله: اندازه‌های استاندارد (عنوان، قطر خارجی، ضخامت) */
const pk=v=>2*v.t<v.d?Math.PI*(v.d-v.t)*v.t*R:0;
const pp=(n,d,t,std,x)=>({n,dr:'pipe',f:[['d','قطر خارجی (میلی‌متر)',d],[...TK,t]],len:6,q:10,kg:pk,sk:['d','t'],std,...x});
const IN=['۱/۲','۳/۴','۱','۱ ۱/۴','۱ ۱/۲','۲','۲ ۱/۲','۳','۴','۵','۶','۸','۱۰','۱۲','۱۴','۱۶'],zip=(D,T,l=IN)=>D.map((d,i)=>[l[i]+' اینچ',d,T[i]]);
const DN=[21.3,26.9,33.7,42.4,48.3,60.3,76.1,88.9,114.3,139.7,165.1],MED=zip(DN,[2.6,2.6,3.2,3.2,3.2,3.6,3.6,4,4.5,4.8,4.8]);
const AD=[21.3,26.7,33.4,42.2,48.3,60.3,73,88.9,114.3,141.3,168.3,219.1,273,323.8,355.6,406.4],
 S40=zip(AD,[2.77,2.87,3.38,3.56,3.68,3.91,5.16,5.49,6.02,6.55,7.11,8.18,9.27,10.31,11.13,12.7]).map(a=>['رده ۴۰، '+a[0],a[1],a[2]]),S80=zip(AD,[3.73,3.91,4.55,4.85,5.08,5.54,7.01,7.62,8.56,9.53,10.97,12.7,15.09,17.48,19.05,21.44]).map(a=>['رده ۸۰، '+a[0],a[1],a[2]]);
/* پروفیل: سطح مقطع با گوشه گرد مطابق EN 10219 */
const bk=(v,r=R)=>{const t=v.t,k=t<=6?2:t<=10?2.5:3;return 2*t<Math.min(v.a,v.b)?(2*t*(v.a+v.b-2*t)-(4-Math.PI)*((k*t)**2-((k-1)*t)**2))*r:0};
const bx=(n,a,b,t,std,x)=>({n,dr:'box',f:[['a','ضلع اول (میلی‌متر)',a],['b','ضلع دوم (میلی‌متر)',b],[...TK,t]],len:6,q:20,kg:v=>bk(v),sk:['a','b','t'],std:std.map(s=>['',...s]),...x});
const rd=(n,d,len,q,x)=>({n,dr:'plain',f:[['d','قطر (میلی‌متر)',d]],len,q,kg:v=>AR(v.d),...x});
const K={sheet:sh('ورق سیاه',10,1500,6),galv:sh('ورق گالوانیزه',.5,1250,2.5,{q:10}),color:sh('ورق رنگی',.5,1250,2.5,{q:10}),oil:sh('ورق روغنی',1,1250,2.5,{q:10}),
 inox:sh('ورق استیل',1,1250,2.5,{f:[['g','رده',7.9,[['۳۰۴',7.9],['۳۱۶',8],['۳۱۰',7.9],['۴۳۰',7.7]]],[...TK,1],[...WD,1250]],kg:v=>v.t*v.w*v.g/1000}),
 checker:sh('ورق آجدار',3,1250,6,{kg:v=>v.t?(v.t*7.85+2)*v.w/1000:0}),pickled:sh('ورق اسیدشویی',2,1250,2.5,{q:10}),alloy:sh('ورق آلیاژی',10,2000,6),wear:sh('ورق ضد سایش',10,2000,6),
 deck:{n:'عرشه فولادی',f:[[...TK,.8],['w','عرض گسترده ورق (میلی‌متر)',1250],['h','ارتفاع موج (میلی‌متر)',75]],len:6,q:10,unit:'برگ',kg:v=>v.t*v.w*R},
 ipe:{n:'تیرآهن',size:180,len:12,q:10},heb:{n:'هاش سنگین',size:160,len:12,q:4},hea:{n:'هاش سبک',size:160,len:12,q:4},
 rebar:{n:'میلگرد آجدار',size:14,len:12,q:50},plain:rd('میلگرد ساده',16,6,50,{std:[6,8,10,12,14,16,18,20,22,25,28,30,32,36,40,50].map(d=>['',d]),sk:['d']}),
 steelbar:rd('میلگرد آلیاژی',50,6,5),coil:rd('کلاف',6.5,1000,1,{dr:'coil',unit:'کلاف',std:[5.5,6.5,8,10,12,14,16].map(d=>['',d]),sk:['d']}),
 stirrup:{n:'خاموت',f:[['d','قطر میلگرد (میلی‌متر)',8],['a','ضلع اول (میلی‌متر)',300],['b','ضلع دوم (میلی‌متر)',300],['c','طول هر قلاب (میلی‌متر)',75]],nolen:1,q:100,unit:'عدد',kg:v=>v.a&&v.b?AR(v.d)*(2*(v.a+v.b)+2*v.c)/1000:0},
 bedbar:{n:'میلگرد بستر',f:[['d','قطر مفتول طولی (میلی‌متر)',4],['e','قطر مفتول میانی (میلی‌متر)',4],['w','عرض (میلی‌متر)',100],['z','گام خرپا (میلی‌متر)',400]],len:3,q:50,kg:v=>v.d&&v.w&&v.z?2*AR(v.d)+AR(v.e)*2*Math.hypot(v.w,v.z/2)/v.z:0},
 pipe:pp('لوله سیاه',60.3,3.6,MED),seamless:pp('لوله مانیسمان',60.3,3.91,[...S40,...S80]),
 spiral:pp('لوله اسپیرال',609.6,8,[['۱۶ اینچ',406.4,6.3],['۲۰ اینچ',508,8],['۲۴ اینچ',609.6,8],['۲۸ اینچ',711,8],['۳۲ اینچ',813,10],['۳۶ اینچ',914,10],['۴۰ اینچ',1016,10],['۴۸ اینچ',1219,12]],{len:12,q:1}),
 scaffold:pp('لوله داربست',48.3,3.2,[['',48.3,2.5],['',48.3,3.2],['',48.3,4]]),galvpipe:pp('لوله گالوانیزه',60.3,3.6,MED),gaspipe:pp('لوله گاز',60.3,3.91,S40),
 indpipe:pp('لوله درزدار صنعتی',60.3,2,[[25.4,1.5],[33.7,2],[42.4,2],[48.3,2],[60.3,2],[76.1,2.5],[88.9,3],[114.3,3],[139.7,4],[168.3,4]].map(a=>['',...a])),
 furnpipe:pp('لوله مبلی',25.4,.9,[[16,.7],[19,.7],[22,.8],[25.4,.9],[31.8,1],[38.1,1],[50.8,1.25]].map(a=>['',...a]),{q:50}),
 casing:pp('لوله جدار چاه',273,6,[['۸ اینچ',219.1,6],['۱۰ اینچ',273,6],['۱۲ اینچ',323.8,6],['۱۴ اینچ',355.6,6],['۱۶ اینچ',406.4,6.3]],{q:5}),waterpipe:pp('لوله آب',60.3,3.6,MED),
 box:bx('پروفیل ساختمانی',40,40,2,[[20,20,2],[30,30,2],[40,40,2],[60,40,2],[60,60,2],[80,40,2],[80,80,3],[100,50,3],[100,100,3]]),
 indbox:bx('پروفیل صنعتی',100,100,5,[[80,80,4],[100,100,4],[100,100,5],[120,120,5],[140,140,5],[150,150,6],[160,80,5],[180,180,6],[200,100,6],[200,200,8],[250,250,8],[300,300,10]],{q:5}),
 doorbox:{n:'پروفیل درب و پنجره',f:[['a','ضلع اول (میلی‌متر)',40],['b','ضلع دوم (میلی‌متر)',30],['c','طول لبه دولایه (میلی‌متر)',15],[...TK,2]],len:6,q:20,kg:v=>{const m=bk(v);return m?m+2*v.c*v.t*R:0}},
 furnbox:bx('پروفیل مبلی',20,20,.9,[[10,10,.7],[20,10,.7],[20,20,.9],[25,25,.9],[30,20,.9],[30,30,1],[40,20,1],[40,40,1.25]],{q:50}),
 galvbox:bx('پروفیل گالوانیزه',40,40,2,[[20,20,1.5],[30,30,1.5],[40,40,2],[60,40,2],[60,60,2],[80,40,2]]),
 inoxbox:bx('پروفیل استیل',40,40,1.5,[[20,20,1],[25,25,1],[30,30,1.5],[40,20,1.5],[40,40,1.5],[60,40,1.5],[80,40,2]],{kg:v=>bk(v,.0079)}),
 zbox:{n:'پروفیل زد',f:[['h','ارتفاع (میلی‌متر)',200],['b','عرض بال (میلی‌متر)',65],['c','لبه (میلی‌متر)',20],[...TK,2]],len:6,q:10,sk:['h','b','c','t'],std:[[140,60,20,2],[160,60,20,2],[180,60,20,2],[200,65,20,2],[200,65,20,2.5],[220,65,20,2.5],[240,65,20,3]].map(a=>['',...a]),kg:v=>v.t&&v.h>2*v.t&&v.b>v.t&&v.c>v.t?(v.h+2*v.b+2*v.c-4*v.t)*v.t*R:0},
 angle:{n:'نبشی',f:[['a','بال (میلی‌متر)',50],[...TK,5]],len:6,q:10,sk:['a','t'],std:Object.keys(ANG).map(s=>['',...s.split('x').map(Number)]),kg:v=>{const s=ANG[v.a+'x'+v.t];return s?s:v.t<v.a?v.t*(2*v.a-v.t)*R:0}},
 unpl:{n:'ناودانی سبک',dr:'unp',nd:1,bw:1,size:100,len:6,q:10},unph:{n:'ناودانی سنگین',dr:'unp',bw:1,size:100,len:6,q:10},unp:{n:'ناودانی هم‌وزن (UNP)',bw:1,size:100,len:6,q:10},tee:{n:'سپری',size:50,len:6,q:10},
 mesh:{n:'مش فولادی',f:[['d','قطر مفتول (میلی‌متر)',8],['a','چشمه عرضی (میلی‌متر)',150],['b','چشمه طولی (میلی‌متر)',150],[...WD,2000]],len:6,q:10,unit:'برگ',kg:v=>v.a&&v.b?AR(v.d)*(v.w/v.a+v.w/v.b):0},
 wire:rd('سیم مفتول',2.5,1000,1,{dr:'coil',unit:'حلقه',std:[1.5,2,2.5,3,4,5,6].map(d=>['',d]),sk:['d']}),
 rabitz:{n:'رابیتس',f:[['t','ضخامت ورق خام (میلی‌متر)',.3],['w','عرض ورق خام پیش از کشش (میلی‌متر)',200]],len:2.5,q:50,unit:'برگ',kg:v=>v.t*v.w*R},
 barbed:{n:'سیم خاردار',f:[['d','قطر رشته (میلی‌متر)',2],['e','قطر خار (میلی‌متر)',2],['z','فاصله خارها (میلی‌متر)',100],['c','مفتول مصرفی هر خار (میلی‌متر)',100]],len:100,q:1,unit:'حلقه',kg:v=>v.z?2*AR(v.d)+AR(v.e)*v.c/v.z:0},
 net:{n:'توری فلزی',f:[['d','قطر مفتول (میلی‌متر)',2.5],['a','چشمه (میلی‌متر)',50],['w','ارتفاع توری (میلی‌متر)',1500]],len:10,q:1,unit:'رول',kg:v=>v.a?AR(v.d)*2*v.w/v.a:0},
 panel:{n:'ساندویچ پانل',f:[['g','هسته',40,[['پلی‌یورتان',40],['پشم سنگ',100],['پلی‌استایرن',15]]],['t','ضخامت ورق رو (میلی‌متر)',.5],['e','ضخامت ورق زیر (میلی‌متر)',.5],['c','ضخامت هسته (میلی‌متر)',50],[...WD,1000]],len:6,q:10,unit:'برگ',kg:v=>(v.t+v.e)*v.w*R+v.c*v.w*v.g/1e6},
 billet:{n:'شمش فولادی',f:[['a','ضلع مقطع (میلی‌متر)',150]],len:12,q:1,unit:'شمش',sk:['a'],std:[100,120,125,130,150,160,180,200].map(a=>['',a]),kg:v=>v.a*v.a*R}};
const WG=[['ورق',['sheet','galv','color','oil','inox','checker','pickled','alloy','wear','deck']],['تیرآهن و هاش',['ipe','heb','hea']],['میلگرد',['rebar','plain','steelbar','coil','stirrup','bedbar']],['لوله',['pipe','seamless','spiral','scaffold','galvpipe','gaspipe','indpipe','furnpipe','casing','waterpipe']],['پروفیل',['box','indbox','doorbox','furnbox','galvbox','inoxbox','zbox']],['نبشی، ناودانی و سپری',['angle','unpl','unph','unp','tee']],['صنایع مفتولی',['mesh','wire','rabitz','barbed','net']],['سایر محصولات',['panel','billet']]];
let S={k:'ipe',v:{}};try{const o=JSON.parse(localStorage.getItem('dornika3'));if(o&&K[o.k]&&o.v)S=o}catch(e){}
const save=()=>{try{localStorage.setItem('dornika3',JSON.stringify(S))}catch(e){}};
const nd=(...a)=>'\u2067'+a.map(x=>nf(x,2)).join(' × ')+'\u2069';
function fields(){const k=K[S.k],v=S.v[S.k]||{},u=k.unit||'شاخه',G=WG.findIndex(g=>g[1].includes(S.k));
 $('tabs').innerHTML=WG.map((g,i)=>`<button type="button" data-g="${i}" aria-pressed="${i===G}">${g[0]}</button>`).join('');
 $('tabs2').innerHTML=WG[G][1].map(i=>`<button type="button" data-k="${i}" aria-pressed="${i===S.k}">${K[i].n}</button>`).join('');
 const inp=(id,l,d,o)=>o?`<label>${l}<select id="c_${id}" data-f="${id}">${o.map(([a,b])=>`<option value="${b}"${+(v[id]??d)===b?' selected':''}>${a}</option>`).join('')}</select></label>`:`<label>${l}<input id="c_${id}" data-f="${id}" inputmode="decimal" autocomplete="off" value="${esc(v[id]??(d===''?'':nf(d,2)))}"></label>`;
 const st=k.std?`<label style="grid-column:1/-1">سایز استاندارد<select id="c_std"><option value="">ابعاد دلخواه</option>${k.std.map((s,i)=>`<option value="${i}">${s[0]?s[0]+' ':''}${s[0]?'('+nd(...s.slice(1))+')':nd(...s.slice(1))}</option>`).join('')}</select></label>`:'';
 $('fields').innerHTML=st+(k.f?k.f.map(a=>inp(...a)).join(''):`<label>سایز<select id="c_size" data-f="size">${Object.keys(T[S.k]).map(s=>`<option value="${s}"${+(v.size||k.size)===+s?' selected':''}>${nf(['rebar','tee'].includes(S.k)?+s:s/10,1)}</option>`).join('')}</select></label>`)+inp('q',`تعداد (${u})`,k.q)+(k.nolen?'':inp('len',`طول ${u} (متر)`,k.len))+inp('p','قیمت هر کیلوگرم (ریال)','')+(k.bw?inp('bw','وزن واقعی شاخه (اختیاری)',''):'');
 const U=['unpl','unph','unp'];$('wt').hidden=!U.includes(S.k);
 if(U.includes(S.k))$('wt').innerHTML=`<h2>جدول وزن ناودانی</h2><p class="nt" style="margin-top:4px">وزن هر شاخه ۶ متری به کیلوگرم</p><table><thead><tr><th>سایز</th><th>سبک</th><th>سنگین</th><th>هم‌وزن (UNP)</th></tr></thead><tbody>${Object.keys(T.unp).map(z=>`<tr><td>${nf(z/10,1)}</td>${U.map(i=>`<td>${T[i][z]?nf(T[i][z]*6,1):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="nt" style="margin-top:16px">ناودانی سبک و سنگین در کارخانه‌های مختلف با وزن متفاوت تولید می‌شود و در برخی فهرست‌های قیمت، ناودانی سنگین این جدول با عنوان «سبک» و ناودانی هم‌وزن با عنوان «سنگین» درج می‌گردد. خواهشمند است ملاک انتخاب، وزن شاخه باشد.</p>`;
 calc()}
/* تصویر مقطع با اندازه‌ها */
function draw(k0,v){let k=K[k0].dr||k0;
 const C=[],W=590,H=430,f=(x,y)=>x.toFixed(1)+','+y.toFixed(1),P=a=>'M'+a.map(p=>f(p[0],p[1])).join('L')+'Z';
 const arc=(cx,cy,q,a0,a1,n=8)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[cx+q*Math.cos(a),cy+q*Math.sin(a)]});
 /* پیش‌زمینه مقطع و امتداد آن در عمق */
 const lum=(nx,ny)=>{const l=Math.max(0,Math.min(1,.42-.5*ny+.12*nx)),a=[86,96,122],b=[238,242,250];return'rgb('+a.map((c,i)=>Math.round(c+(b[i]-c)*l)).join()+')'};
 function ext(a,dx,dy){let s=0;a.forEach((p,i)=>{const q=a[(i+1)%a.length];s+=p[0]*q[1]-q[0]*p[1]});if(s<0)a=[...a].reverse();
  return a.map((p,i)=>{const q=a[(i+1)%a.length],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,n=[(q[1]-p[1])/l,(p[0]-q[0])/l];return{p,q,n,z:(p[0]+q[0]-p[1]-q[1])/2}}).filter(e=>e.n[0]*dx+e.n[1]*dy>.01).sort((a,b)=>a.z-b.z)
   .map(e=>{const c=lum(...e.n);return`<path d="${P([e.p,e.q,[e.q[0]+dx,e.q[1]+dy],[e.p[0]+dx,e.p[1]+dy]])}" fill="${c}" stroke="${c}" stroke-width=".8"/>`}).join('')}
 const face=(d,x='')=>`<path d="${d}" fill="url(#gf)" stroke="#39435f" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd" ${x}/>`;
 const N='#e3e9f1',O='#4aaeff',line=(x1,y1,x2,y2,m=1)=>`<path d="M${f(x1,y1)}L${f(x2,y2)}" stroke="${O}" stroke-width="2.2" fill="none"${m?' marker-start="url(#ar)" marker-end="url(#ar)"':''}/>`,
  ex=(x1,y1,x2,y2)=>`<path d="M${f(x1,y1)}L${f(x2,y2)}" stroke="#9aa3c0" stroke-width="1.1"/>`;
 const mm=n=>n>0?nf(n,1):'—';
 const tx=(x,y,s,n,val,an='middle')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" direction="rtl" fill="${N}" font-size="20">${n} <tspan fill="${O}" font-weight="700" font-family="Arial,sans-serif">(${s})</tspan></text><text x="${x.toFixed(1)}" y="${(y+27).toFixed(1)}" text-anchor="${an}" direction="ltr" fill="${N}" font-size="25" font-weight="800">${val}</text>`;
 /* پیکان به یک ضخامت: دو سر ضخامت با نشانه نارنجی و خط راهنما تا نوشته */
 const thick=(x1,y1,x2,y2,lx,ly,s,n,val)=>{const mx=(x1+x2)/2,my=(y1+y2)/2;return`<path d="M${f(mx,my)}L${f(lx-6,ly)}" stroke="${O}" stroke-width="1.6"/><path d="M${f(x1,y1)}L${f(x2,y2)}" stroke="${O}" stroke-width="7"/><circle cx="${lx-6}" cy="${ly}" r="3.5" fill="${O}"/>`+tx(lx+74,ly-6,s,n,val)};
 let g='',X0=128,B=330;const DX=92,DY=-58;
 const vd=(x,y1,y2,s,n,val)=>ex(X0-4,y1,x-8,y1)+ex(X0-4,y2,x-8,y2)+line(x,y1+3,x,y2-3)+tx(x-56,(y1+y2)/2-8,s,n,val);
 const hd=(x1,x2,y,s,n,val)=>ex(x1,B+4,x1,y+8)+ex(x2,B+4,x2,y+8)+line(x1+3,y,x2-3,y)+tx((x1+x2)/2,y+26,s,n,val);
 const M=(p,w,c)=>`<path d="M${p.map(q=>f(...q)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,bar=(p,w)=>M(p,w+2.4,'#4a5473')+M(p,w,'#aab3c9')+`<g transform="translate(${-w*.12},${-w*.16})">${M(p,Math.max(1,w*.34),'#f1f4fb')}</g>`;
 /* نوشته بالای تصویر با خط راهنما تا نقطه موردنظر */
 const top=(x,px,py,s,n,val)=>`<path d="M${f(x,76)}L${f(px,py)}" stroke="${O}" stroke-width="1.6"/><circle cx="${px}" cy="${py}" r="4.5" fill="${O}"/>`+tx(x,36,s,n,val);
 if(DIM[k]&&k!=='tee'){const nd=K[k0].nd,[b,s,t,h=+v.size]=(DIM[k0]||DIM[k])[v.size],c=225/h,w=b*c,S=Math.max(6,s*c),T=Math.max(8,t*c),r=11,y0=B-225;X0=k==='heb'||k==='hea'?128:k==='unp'?170:158;const x1=X0+w,m=X0+w/2;let a;
  if(k==='unp'){const e=T*.68,i=T*1.3;a=[[X0,y0],[x1,y0],[x1,y0+e-3],[x1-5,y0+e+1],...arc(X0+S+r,y0+i+r,r,270,180),...arc(X0+S+r,B-i-r,r,180,90),[x1-5,B-e-1],[x1,B-e+3],[x1,B],[X0,B]]}
  else a=[[X0,y0],[x1,y0],[x1,y0+T],...arc(m+S/2+r,y0+T+r,r,270,180),...arc(m+S/2+r,B-T-r,r,180,90),[x1,B-T],[x1,B],[X0,B],[X0,B-T],...arc(m-S/2-r,B-T-r,r,90,0),...arc(m-S/2-r,y0+T+r,r,0,-90),[X0,y0+T]];
  const wx=k==='unp'?X0:m-S/2,fx=k==='unp'?X0+w*.62:X0+w*.86;
  g=ext(a,DX,DY)+face(P(a))+vd(X0-22,y0,B,'h','ارتفاع',mm(h))+hd(X0,x1,B+26,'b','عرض بال',nd?'متغیر':mm(b))+thick(fx,y0,fx,y0+T,438,y0+12,'t','ضخامت بال',nd?'متغیر':mm(t))+thick(wx,B-92,wx+S,B-92,438,B-92,'s','ضخامت جان',nd?'متغیر':mm(s))}
 else if(k==='tee'){const[b,s]=DIM.tee[v.size],c=205/b,q=205,T=s*c,y0=B-q,r=10;X0=150;const x1=X0+q,m=X0+q/2,a=[[X0,y0],[x1,y0],[x1,y0+T],...arc(m+T/2+r,y0+T+r,r,270,180),[m+T/2,B],[m-T/2,B],...arc(m-T/2-r,y0+T+r,r,0,-90),[X0,y0+T]];
  g=ext(a,DX,DY)+face(P(a))+vd(X0-22,y0,B,'h','ارتفاع',mm(b))+ex(X0,y0+T+4,X0,B+34)+ex(x1,y0+T+4,x1,B+34)+line(X0+3,B+26,x1-3,B+26)+tx(m,B+52,'b','عرض بال',mm(b))+thick(X0+q*.86,y0,X0+q*.86,y0+T,438,y0+12,'t','ضخامت بال',mm(s))+thick(m-T/2,B-60,m+T/2,B-60,438,B-70,'s','ضخامت جان',mm(s))}
 else if(k==='zbox'){const h=v.h||200,c=200/h,w=Math.max(34,(v.b||60)*c),T=Math.max(6,Math.min(14,v.t*c*1.6||6)),e=Math.max(T+8,(v.c||20)*c),y0=B-200,wx=200,L=wx+T-w,q=wx+w;X0=L;
  const a=[[L,y0],[wx+T,y0],[wx+T,B-T],[q-T,B-T],[q-T,B-e],[q,B-e],[q,B],[wx,B],[wx,y0+T],[L+T,y0+T],[L+T,y0+e],[L,y0+e]];
  g=ext(a,DX,DY)+face(P(a))+vd(L-18,y0,B,'h','ارتفاع',mm(v.h))+hd(wx,q,B+26,'b','عرض بال',mm(v.b))+thick(q-T/2,B-e,q-T/2,B,448,B-14,'c','لبه',mm(v.c))+thick(wx,B-110,wx+T,B-110,448,B-110,'t','ضخامت',mm(v.t))}
 else if(k==='billet'){X0=150;const y0=B-205,x1=X0+205,a=[[X0+7,y0],[x1-7,y0],[x1,y0+7],[x1,B-7],[x1-7,B],[X0+7,B],[X0,B-7],[X0,y0+7]];g=ext(a,DX*1.5,DY*1.5)+face(P(a))+vd(X0-22,y0,B,'A','ضلع',mm(v.a))+hd(X0,x1,B+26,'A','ضلع',mm(v.a))}
 else if(k==='coil'){const w=Math.max(5,Math.min(12,(v.d||6)*1.1)),n=9;for(let i=n;i>=0;i--)g+=bar(arc(0,0,1,0,360,72).map(p=>[235+i*w*1.05+p[0]*112,235-i*w*.62+p[1]*128]),w);const px=235+n*w*1.05+112,py=235-n*w*.62;g+=`<path d="M${f(px,py)}L478,${py+30}" stroke="${O}" stroke-width="1.6"/><circle cx="${px}" cy="${py}" r="5" fill="${O}"/><circle cx="478" cy="${py+30}" r="3.5" fill="${O}"/>`+tx(528,py+62,'D','قطر',mm(v.d))}
 else if(k==='stirrup'){const a0=v.a||300,b0=v.b||300,c=215/Math.max(a0,b0),w=Math.max(60,b0*c),h=Math.max(60,a0*c),W0=Math.max(7,Math.min(15,(v.d||8)*1.2)),x=170,y=B-h,r=16,x1=x+w,e=Math.min(w*.45,h*.45,Math.max(24,(v.c||75)*c));X0=x;
  g=bar([[x+r+e*.7,y+r+e*.7+6],[x+r*.5,y+r*.8+4],...arc(x+r,y+r,r,200,270),[x1-r,y],...arc(x1-r,y+r,r,270,360),[x1,B-r],...arc(x1-r,B-r,r,0,90),[x+r,B],...arc(x+r,B-r,r,90,180),[x,y+r],...arc(x+r,y+r,r,180,250),[x+r+e*.7+8,y+e*.7]],W0)
   +vd(x-26,y,B,'A','ضلع اول',mm(v.a))+hd(x,x1,B+26,'B','ضلع دوم',mm(v.b))+thick(x1-W0/2,y+h*.62,x1+W0/2,y+h*.62,432,y+h*.62,'D','قطر',mm(v.d))+`<path d="M${f(x+r+e*.7+8,y+e*.7)}L426,${f(y+24,0).split(',')[0]}" stroke="${O}" stroke-width="1.6"/><circle cx="426" cy="${(y+24).toFixed(1)}" r="3.5" fill="${O}"/>`+tx(506,y+16,'C','طول قلاب',mm(v.c))}
 else if(k==='bedbar'){const A=[60,330],D=[400,-130],Z=[70,44],n=4,w=Math.max(6,Math.min(11,(v.d||4)*1.8)),e=Math.max(5,Math.min(10,(v.e||4)*1.8)),p=(s,z)=>[A[0]+D[0]*s+Z[0]*z,A[1]+D[1]*s+Z[1]*z-20],z=[];for(let i=0;i<=n*2;i++)z.push(p(.04+.92*i/(n*2),i%2));
  g=bar([p(0,0),p(1,0)],w)+bar(z,e)+bar([p(0,1),p(1,1)],w)+top(110,...p(.22,0),'D','قطر طولی',mm(v.d))+top(300,...[(z[3][0]+z[4][0])/2,(z[3][1]+z[4][1])/2],'d','قطر میانی',mm(v.e))+line(...p(0,0).map((q,i)=>q-(i?0:14)),...p(0,1).map((q,i)=>q-(i?0:14)))+tx(66,392,'W','عرض',mm(v.w))+line(z[5][0]+16,z[5][1]+22,z[7][0]+16,z[7][1]+22)+tx(z[6][0]+84,z[6][1]+118,'P','گام خرپا',mm(v.z))}
 else if(k==='barbed'){const y=250,w=Math.max(5,Math.min(9,(v.d||2)*3)),e=Math.max(4,Math.min(8,(v.e||2)*2.6)),s=o=>Array.from({length:91},(_,i)=>[40+i*5.6,y+Math.sin(i/90*Math.PI*12+o)*7]);g=bar(s(0),w)+bar(s(Math.PI),w);for(const x of[130,295,460])g+=bar([[x-34,y-44],[x-4,y-6],[x+4,y+6],[x+34,y+44]],e)+bar([[x+34,y-40],[x+4,y-8],[x-4,y+8],[x-34,y+40]],e);
  g+=top(110,212,y,'D','قطر رشته',mm(v.d))+top(420,484,y-30,'d','قطر خار',mm(v.e))+ex(130,y+54,130,y+90)+ex(295,y+54,295,y+90)+line(133,y+80,292,y+80)+tx(212,y+110,'P','فاصله خارها',mm(v.z))}
 else if(['mesh','net','rabitz'].includes(k)){const X=60,Y=325,w=250,dx=210,dy=-165,p=(u,z)=>[X+w*u+dx*z,Y+dy*z],q=Math.max(4,Math.min(9,(v.d||1)*.9));X0=X;
  if(k==='mesh'){for(let i=6;i>=0;i--)g+=bar([p(-.03,i/6),p(1.03,i/6)],q);for(let i=0;i<7;i++)g+=bar([p(i/6,-.03),p(i/6,1.03)],q);g+=top(100,...p(.5/6,5/6).map((c,i)=>c),'a','چشمه عرضی',mm(v.a))+line(...p(0,5/6),...p(1/6,5/6),0)+top(290,...p(3/6,4.5/6),'b','چشمه طولی',mm(v.b))+line(...p(3/6,4/6),...p(3/6,5/6),0)+top(480,...p(5/6,4/6),'D','قطر مفتول',mm(v.d))}
  else{const n=k==='net'?8:12,W1=k==='net'?q*.7:2.6;if(k==='rabitz')g+=`<path d="${P([p(0,0),p(1,0),p(1,1),p(0,1)])}" fill="#dfe4f0"/>`;for(let i=-n+1;i<n;i++)for(const s of[1,-1]){const c=i/n,a=Math.max(0,c),b=Math.min(1,1+c),z=s>0?[p(a-c<0?0:a-c,0),p]:0,l=[[a,a-c],[b,b-c]].map(([x,t])=>s>0?p(x,t):p(1-x,t));g+=k==='net'?bar(l,W1):M(l,W1,'#7d88a6')}
   g+=k==='net'?bar([p(0,0),p(1,0),p(1,1),p(0,1),p(0,0)],q*.8)+top(150,...p(.5,1-.5/8),'a','چشمه',mm(v.a))+top(420,...p(.75,.75),'D','قطر مفتول',mm(v.d)):[0,.25,.5,.75,1].map(z=>bar([p(z,0),p(z,1)],6)).join('')+top(290,...p(.5,.8),'t','ضخامت ورق خام',mm(v.t))}
  g+=(k==='rabitz'?'':ex(X,Y+6,X,Y+34)+ex(X+w,Y+6,X+w,Y+34)+line(X+3,Y+26,X+w-3,Y+26)+tx(X+w/2,Y+54,k==='net'?'H':'W',k==='net'?'ارتفاع':'عرض',mm(v.w)))+line(X+w+22,Y+3,X+w+dx+20,Y+dy+5)+tx(X+w+dx/2+100,Y+dy/2+24,'L','طول (متر)',nf(v.len,2))}
 else if(k==='deck'){const n=3,u=92,h=Math.max(26,Math.min(80,v.h||75)),T=Math.max(5,Math.min(9,(v.t||.8)*6)),y=310,a=[],b=[];X0=134;for(let i=0;i<n;i++){const x=X0+i*u;a.push([x,y],[x+30,y],[x+46,y-h],[x+84,y-h])}a.push([X0+n*u,y],[X0+n*u+24,y]);for(const q of[...a].reverse())b.push([q[0],q[1]+T]);const z=[...a,...b],x2=X0+n*u+24;
  g=ext(z,150,-100)+face(P(z))+thick(X0+65,y-h,X0+65,y-h+T,0,0,'','','').split('<text')[0].replace(/<path[^>]*stroke-width="1.6"\/>|<circle[^>]*>/g,'')+top(250,X0+65,y-h,'t','ضخامت',mm(v.t))+ex(X0+26,y-h,X0-30,y-h)+ex(X0-4,y,X0-30,y)+line(X0-22,y-h+2,X0-22,y-2)+tx(X0-78,y-h/2-8,'h','ارتفاع',mm(v.h))+ex(X0,y+T+4,X0,y+T+34)+ex(x2,y+T+4,x2,y+T+34)+line(X0+3,y+T+26,x2-3,y+T+26)+tx((X0+x2)/2,y+T+54,'W','عرض گسترده',mm(v.w))}
 else if(k==='panel'){const w=230,dx=170,dy=-130,y=310,C=Math.max(34,Math.min(80,(v.c||50)*.9)),T=8,X=66;X0=X;const l=(y1,y2)=>[[X,y1],[X+w,y1],[X+w,y2],[X,y2]],core=l(y-T-C,y-T),e=ext(core,dx,dy).replace(/(fill|stroke)="rgb[^"]*"/g,'$1="#f3c878"');
  g=ext(l(y-T,y),dx,dy)+face(P(l(y-T,y)))+e+`<path d="${P(core)}" fill="#ffdf9e" stroke="#39435f" stroke-width="1.2"/>`+ext(l(y-2*T-C,y-T-C),dx,dy)+face(P(l(y-2*T-C,y-T-C)))
   +top(80,X+34,y-1.5*T-C,'t','ورق رو',mm(v.t))+top(210,X+110,y-T-C/2,'C','هسته',mm(v.c))+top(340,X+190,y-T/2,'e','ورق زیر',mm(v.e))+ex(X,y+4,X,y+34)+ex(X+w,y+4,X+w,y+34)+line(X+3,y+26,X+w-3,y+26)+tx(X+w/2,y+54,'W','عرض',mm(v.w))+line(X+w+20,y+3,X+w+dx+18,y+dy+5)+tx(X+w+dx/2+100,y+dy/2+24,'L','طول (متر)',nf(v.len,2))}
 else if(k==='angle'){const c=205/(v.a||50),q=205,T=Math.min(q*.45,Math.max(8,v.t*c||8)),y0=B-q,r=12;X0=150;const a=[[X0,y0],[X0+T-5,y0],[X0+T,y0+5],...arc(X0+T+r,B-T-r,r,180,90),[X0+q-5,B-T],[X0+q,B-T+5],[X0+q,B],[X0,B]];
  g=ext(a,DX,DY)+face(P(a))+vd(X0-22,y0,B,'A','بال',mm(v.a))+hd(X0,X0+q,B+26,'A','بال',mm(v.a))+thick(X0,B-120,X0+T,B-120,438,B-150,'t','ضخامت',mm(v.t))}
 else if(k==='box'||k==='doorbox'){const dd=k==='doorbox';const a0=v.a||40,b0=v.b||40,c=(dd?170:210)/Math.max(a0,b0),w=Math.max(40,b0*c),h=Math.max(40,a0*c),y0=B-h,T=Math.min(w*.4,h*.4,Math.max(7,v.t*c||7));X0=150+(210-w)/2;const x1=X0+w;
  const lw=dd?Math.min(90,Math.max(24,(v.c||15)*c)):0,o=dd?[[X0,y0],[x1,y0],[x1,B-2*T],[x1+lw,B-2*T],[x1+lw,B],[X0,B]]:[[X0,y0],[x1,y0],[x1,B],[X0,B]],n=[[X0+T,y0+T],[x1-T,y0+T],[x1-T,B-T],[X0+T,B-T]],e=90;
  g=ext(o,DX,DY)+`<clipPath id="ci"><path d="${P(n)}"/></clipPath><g clip-path="url(#ci)"><path d="${P(n)}" fill="#1f2740"/><path d="${P([n[3],n[2],[n[2][0]+e,n[2][1]-57],[n[3][0]+e,n[3][1]-57]])}" fill="#77819f"/><path d="${P([n[0],n[3],[n[3][0]+e,n[3][1]-57],[n[0][0]+e,n[0][1]-57]])}" fill="#4d5775"/></g>`+face(P(o)+P(n))+vd(X0-22,y0,B,'A','ضلع اول',mm(v.a))+hd(X0,x1,B+26,'B','ضلع دوم',mm(v.b))+thick(x1-T,y0+h*.5,x1,y0+h*.5,dd?444:438,y0+h*(dd?.3:.5)+4,'t','ضخامت',mm(v.t))+(dd?thick(x1,B-T,x1+lw,B-T,444,B-12,'c','لبه دولایه',mm(v.c)):'')}
 else if(k==='pipe'||k==='rebar'||k==='plain'){const R0=k==='pipe'?100:62,cx=k==='pipe'?205:170,cy=B-R0-(k==='pipe'?0:30),o=arc(cx,cy,R0,0,360,72).slice(0,-1);X0=cx-R0;const dx=k==='pipe'?DX:190,dy=k==='pipe'?DY:-112;
  g=ext(o,dx,dy);
  if(k!=='pipe'){if(k==='rebar')for(let i=1;i<9;i++){const p=(i-.35)/9,x=cx+dx*p,y=cy+dy*p,q=arc(x,y,R0+2,-116,46,18),z=arc(x+9,y-5,R0+2,46,-116,18);g+=`<path d="${P([...q,...z])}" fill="#6b7592" opacity=".62"/><path d="M${q.map(p=>f(...p)).join('L')}" stroke="#f6f8fd" stroke-width="1.6" fill="none" opacity=".8"/>`}
   g+=face(P(o))+line(cx-R0+3,cy,cx+R0-3,cy)+ex(cx-R0,cy,cx-R0,B+18)+ex(cx+R0,cy,cx+R0,B+18)+tx(cx,B+24,'D','قطر',mm(v.size||v.d))}
  else{const T=Math.min(R0*.8,Math.max(8,v.t*200/(v.d||60)||8)),n=arc(cx,cy,R0-T,0,360,72).slice(0,-1);
   g+=`<clipPath id="ci"><path d="${P(n)}"/></clipPath><linearGradient id="gi" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#141a2e"/><stop offset=".6" stop-color="#4a5473"/><stop offset="1" stop-color="#a5aec6"/></linearGradient><path d="${P(n)}" fill="url(#gi)"/><g clip-path="url(#ci)"><circle cx="${cx+80}" cy="${cy-50}" r="${R0-T}" fill="#121829"/></g>`+face(P(o)+P(n))+hd(cx-R0,cx+R0,B+26,'D','قطر خارجی',mm(v.d))+thick(cx+R0-T,cy+6,cx+R0,cy+6,438,cy+30,'t','ضخامت',mm(v.t))}}
 else{const T=Math.max(8,Math.min(34,(v.t||10)*1.1)),w=230,dx=170,dy=-130,y=300;X0=66;const a=[[X0,y-T],[X0+w,y-T],[X0+w,y],[X0,y]];
  g=ext(a,dx,dy)+`<path d="${P([a[0],a[1],[a[1][0]+dx,a[1][1]+dy],[a[0][0]+dx,a[0][1]+dy]])}" fill="${k0==='color'?'#3d7be6':'url(#gt)'}"/>`+(k0==='checker'?Array.from({length:77},(_,i)=>{const p=(i%11+.5)/11,q=((i/11|0)+.5)/7,x=X0+w*p+dx*q,z=y-T+dy*q,s=i%2;return`<path d="M${f(x-(s?7:5),z+(s?0:4))}L${f(x+(s?7:5),z-(s?0:4))}" stroke="#7d88a6" stroke-width="4" stroke-linecap="round"/>`}).join(''):'')+face(P(a))+ex(X0,y+4,X0,y+34)+ex(X0+w,y+4,X0+w,y+34)+line(X0+3,y+26,X0+w-3,y+26)+tx(X0+w/2,y+54,'W','عرض',mm(v.w))
   +line(X0+w+20,y+3,X0+w+dx+18,y+dy+5)+tx(X0+w+dx/2+100,y+dy/2+18,'L','طول (متر)',nf(v.len,2))+`<path d="M${f(X0+42,y-T/2)}L${f(X0+42,y-T-86)}" stroke="${O}" stroke-width="1.6"/><path d="M${f(X0+42,y-T)}L${f(X0+42,y)}" stroke="${O}" stroke-width="7"/><circle cx="${X0+42}" cy="${y-T-86}" r="3.5" fill="${O}"/>`+tx(X0+42,y-T-124,'t','ضخامت',mm(v.t))}
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="تصویر مقطع ${K[k0].n} و اندازه‌های آن به میلی‌متر"><defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f4f6fb"/><stop offset=".45" stop-color="#b9c1d4"/><stop offset=".7" stop-color="#dfe4ee"/><stop offset="1" stop-color="#8f99b3"/></linearGradient><linearGradient id="gt" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#a9b2c8"/><stop offset=".45" stop-color="#f5f7fc"/><stop offset=".7" stop-color="#c3cbdc"/><stop offset="1" stop-color="#e6eaf3"/></linearGradient><marker id="ar" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${O}"/></marker></defs>${g}</svg><figcaption>ابعاد به میلی‌متر</figcaption>`}
function calc(){const k=K[S.k],u=k.unit||'شاخه',v={};document.querySelectorAll('#fields [data-f]').forEach(e=>v[e.dataset.f]=num(e.value));if(!v.len)v.len=k.nolen?1:k.len;
 if(k.std)$('c_std').value=String(k.std.findIndex(s=>k.sk.every((a,i)=>v[a]===s[i+1]))).replace('-1','');
 const one=k.bw&&v.bw>0?v.bw:(k.f?k.kg(v):T[S.k][v.size])*v.len,all=one*v.q;
 $('unitl').textContent=one>0?k.nolen?`وزن هر ${u}`:`وزن هر ${u} ${nf(v.len,2)} متری`:'وزن';$('total').innerHTML=one>0?`${nf(one,one<10?3:1)}<small>کیلوگرم</small>`:'<small>لطفاً ابعاد را تکمیل فرمایید</small>';
 $('dg').innerHTML=draw(S.k,v);
 $('det').innerHTML=all>0?`<dt>وزن کل ${nf(v.q)} ${u}</dt><dd>${nf(all,1)} کیلوگرم</dd>`+(v.p?`<dt>مبلغ برآوردی</dt><dd>${nf(all*v.p)} ریال</dd>`:''):''}
$('tabs').onclick=e=>{const b=e.target.closest('[data-g]');if(b){S.k=WG[b.dataset.g][1][0];save();fields()}};
$('tabs2').onclick=e=>{const b=e.target.closest('[data-k]');if(b){S.k=b.dataset.k;save();fields()}};
$('fields').oninput=e=>{if(e.target.id==='c_std'){const k=K[S.k],s=k.std[e.target.value];if(s){const o=S.v[S.k]=S.v[S.k]||{};k.sk.forEach((a,i)=>{o[a]=nf(s[i+1],2);$('c_'+a).value=o[a]})}save();calc();return}
 (S.v[S.k]=S.v[S.k]||{})[e.target.dataset.f]=e.target.value;if($('c_bw')&&['size','len'].includes(e.target.dataset.f)){$('c_bw').value='';S.v[S.k].bw=''}save();calc()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-c]');if(a){S.k=a.dataset.c;save();if(PG==='weight')fields()}});
if(PG==='weight')fields();
/* ---- صفحه‌ها ---- */
/* همه دامنه‌های جانبی به نشانی اصلی منتقل می‌شوند */
if(/(^www\.ahandornika\.com|ahandornika\.ir)$/.test(location.hostname))location.replace('https://ahandornika.com'+location.pathname+location.search+location.hash);
/* هر محصول صفحه و نشانی مستقل دارد؛ نشانی‌های قدیمی دارای # به صفحه جدید منتقل می‌شوند */
{const h={sheet:'black',products:'prices'}[location.hash.slice(1)]||location.hash.slice(1);if(PG==='home'&&h!=='home'&&U[h])location.replace(U[h])}
document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')===U[PG]&&a.setAttribute('aria-current','page'));
$('mo').toggleAttribute('aria-current',!!PRODUCTS[PG]||PG==='prices');
fetch('/prices.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(!d)return;setP(d);if(PRODUCTS[PG])product(PG);else if(PG==='prices')prices();document.documentElement.dataset.ready=1}).catch(()=>{});
}
