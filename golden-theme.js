/* GOLDEN — custom storefront theme for golden1964.co.il (vanilla JS, no dependencies) */
(function(){'use strict';
var TEL='0545837315',PHONE='054-5837315';
var CDN='https://cdn.istores.co.il/image/upload/';
var LOGO='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#9b0c0e"/><path fill="#fff" fill-rule="evenodd" d="M44.8 8.8 44.1 9.4 41.1 17.8 40.7 18.3 38.3 18.7 35.1 19.6 27.6 22.3 20.6 25.4 18.3 27.1 18.3 27.6 18.6 27.7 21.4 27.5 23.9 27.7 27.0 29.0 29.1 30.7 30.9 32.6 32.2 34.4 33.6 37.3 34.2 39.3 34.6 42.1 34.4 45.8 33.6 48.7 31.3 54.3 30.8 58.0 30.3 58.8 29.5 58.8 28.4 58.0 26.6 56.4 24.3 53.7 22.9 51.4 21.5 47.3 20.4 45.0 19.7 44.1 17.3 42.0 14.9 40.7 10.4 39.7 6.6 39.7 5.2 39.9 4.3 40.5 4.1 41.0 4.1 41.9 4.7 42.6 5.3 42.9 8.7 43.1 10.4 43.6 11.6 44.3 12.5 45.4 13.9 49.1 14.6 52.9 15.6 61.6 17.2 67.3 20.0 72.9 22.5 76.2 25.6 79.3 28.2 81.4 31.2 83.3 37.3 86.1 40.8 87.2 43.6 87.7 46.3 87.9 51.4 87.8 56.9 86.8 63.0 84.6 68.1 81.9 70.7 80.2 74.3 77.2 76.8 74.7 79.3 71.6 80.8 69.2 82.6 65.4 83.5 62.5 84.0 59.5 84.2 55.9 84.0 52.4 84.1 51.0 84.6 50.5 88.4 50.1 91.0 49.2 92.6 47.8 93.1 46.9 93.1 46.3 92.4 45.5 89.3 45.2 85.9 45.2 82.7 45.7 80.5 46.4 78.6 47.5 73.2 52.0 71.8 52.7 71.1 52.5 70.6 51.9 70.6 47.8 72.4 37.0 72.6 33.2 72.5 28.9 72.1 25.8 71.2 22.1 68.6 16.7 66.7 14.2 65.1 12.8 64.2 12.3 63.4 12.3 50.1 17.3 49.0 17.4 48.3 16.4 46.3 10.2 45.5 8.9ZM52.3 67.6 53.3 67.6 53.9 67.8 54.7 68.4 55.2 69.3 55.2 70.6 55.0 71.2 54.1 72.1 53.4 72.4 52.2 72.4 51.5 72.1 50.4 70.6 50.4 69.3 50.8 68.6 51.4 67.9ZM43.8 67.7 45.4 67.7 45.9 67.9 46.9 69.2 47.1 70.4 46.7 71.4 45.3 72.4 44.0 72.4 43.4 72.1 42.2 70.6 42.2 69.3 42.5 68.8ZM35.0 67.4 36.6 67.3 37.4 67.7 38.2 68.6 38.3 70.2 37.7 71.2 36.9 71.8 35.2 71.8 34.7 71.5 33.8 70.4 33.8 68.7ZM61.2 64.6 62.1 64.6 63.2 65.1 63.9 65.9 64.2 66.9 63.9 68.4 63.0 69.3 62.0 69.7 60.9 69.6 59.7 68.7 59.2 67.4 59.5 65.8 60.3 65.0ZM29.5 63.0 30.4 63.0 31.3 63.4 31.9 64.0 32.3 65.0 31.9 66.5 31.2 67.3 30.5 67.6 29.4 67.6 28.8 67.3 27.9 66.4 27.6 65.6 27.6 64.9 28.0 64.0 28.6 63.4ZM70.0 60.4 71.5 60.8 72.3 61.6 72.6 62.5 72.6 63.4 72.3 64.2 70.9 65.3 69.6 65.3 68.6 64.8 67.7 63.1 67.8 62.1 68.8 60.8ZM24.2 58.4 25.3 58.7 25.8 59.0 26.6 60.3 26.6 61.2 26.1 62.3 24.7 63.1 23.2 62.8 22.3 62.0 22.0 61.3 22.0 60.2 22.4 59.4 23.0 58.8ZM76.0 56.4 77.2 56.4 77.9 56.6 79.0 58.1 79.0 59.4 78.8 59.9 77.4 61.1 76.0 61.1 75.1 60.6 74.3 59.5 74.2 58.4 74.7 57.3ZM19.2 54.2 20.5 54.2 21.4 54.7 22.0 55.6 22.0 57.3 20.7 58.5 19.6 58.7 18.8 58.4 17.8 57.4 17.7 55.7 17.9 55.2ZM63.9 17.3 66.3 19.6 67.7 22.0 68.4 24.4 69.0 27.7 69.1 35.0 68.8 38.0 68.2 41.7 66.0 48.6 66.2 51.5 66.7 53.1 67.8 55.2 67.8 55.9 67.4 56.7 65.6 58.5 62.1 60.8 58.3 62.5 54.2 63.6 49.4 64.2 44.9 64.2 39.7 63.6 36.8 62.8 36.1 62.0 35.5 59.8 35.1 57.0 35.1 55.1 35.8 50.5 37.3 44.4 37.5 38.4 36.9 34.4 36.1 31.9 35.2 29.9 33.3 26.6 33.3 25.7 33.6 25.2 34.2 24.6 35.2 24.3 36.3 24.4 38.0 25.2 41.0 28.0 42.7 31.3 43.6 35.0 44.0 38.8 43.8 44.1 42.9 48.6 42.9 49.4 43.3 49.5 45.4 47.5 46.8 45.2 47.7 41.5 47.7 37.8 47.3 35.4 46.3 32.1 44.7 28.9 42.1 25.8 41.9 25.3 41.9 24.3 42.4 23.3 43.6 21.9 44.3 21.5 45.4 21.4 47.2 22.3 49.5 24.6 51.0 26.7 51.9 28.5 52.8 31.0 53.3 33.6 53.6 39.6 53.2 43.6 52.4 48.2 52.7 48.5 53.9 47.6 55.5 45.4 56.2 43.4 56.9 39.9 56.9 35.5 56.5 33.3 55.5 30.7 54.3 28.8 51.9 25.7 51.7 24.8 51.7 23.4 52.0 21.9 52.7 20.6 53.6 20.0 54.6 20.0 56.6 21.1 58.4 23.0 60.3 26.6 61.2 29.6 61.6 32.3 61.5 37.9 60.4 44.1 60.6 45.2 61.3 45.3 62.5 44.0 63.7 41.3 64.4 38.3 64.4 33.7 63.4 28.6 62.3 25.7 60.4 21.8 60.1 20.6 60.1 19.3 60.6 18.4 61.7 17.3 62.6 16.9Z"/></svg>';
var I={
truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13v10H1z"/><path d="M14 9h4l4 4v3h-8z"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M19.5 19c0 1.5-2 2.5-5 2.5"/></svg>',
user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
crown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>'
};
function img(file,w,h){return CDN+'e_trim/c_fit,w_'+w+',h_'+h+'/clients/149996/'+file;}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function ready(){
 var root=document.documentElement;root.classList.add('gr');
 /* favicon */
 try{var fav='data:image/svg+xml,'+encodeURIComponent(LOGO.replace(' aria-hidden="true"',''));document.querySelectorAll('link[rel*=icon]').forEach(function(l){l.parentNode.removeChild(l);});var lk=document.createElement('link');lk.rel='icon';lk.type='image/svg+xml';lk.href=fav;document.head.appendChild(lk);}catch(e){}
 var header=document.querySelector('.header');
 if(header&&!document.querySelector('.gr-topbar')){
  var bar=el('div','gr-topbar','<div class="gr-wrap">'+
   '<span>'+I.truck+'איסוף עצמי מהמפעל או משלוח</span><i></i>'+
   '<span>'+I.card+'תשלום מאובטח בכרטיסי אשראי</span><i></i>'+
   '<span>'+I.shield+'מוצרים באיכות גבוהה</span><i></i>'+
   '<a href="tel:'+TEL+'">'+I.phone+'<span>שירות לקוחות<b dir="ltr">'+PHONE+'</b></span></a></div>');
  header.prepend(bar);
 }
 document.querySelectorAll('.logo a,.fixed_logo a').forEach(function(a){
  a.innerHTML='<span class="gr-logo"><span class="gr-logo-mark">'+LOGO+'</span><span class="gr-logo-text"><b>GOLDEN</b><small><i></i>SINCE 1964<i></i></small></span></span>';
  a.setAttribute('aria-label','Golden — דף הבית');
 });
 var cart=document.querySelector('.header .header-cart');
 if(cart&&!document.querySelector('.gr-account')){
  var acc=el('a','gr-account',I.user+'<span>התחברות</span>');acc.href='/login/';cart.before(acc);
  var c=document.querySelector('#cart');if(c&&!c.querySelector('.gr-cart-label')){c.insertAdjacentHTML('beforeend','<span class="gr-cart-label">סל קניות</span>');}
 }
 var search=document.querySelector('.header-search input');if(search)search.placeholder='חפש מוצר, ריח או קטגוריה...';
 var nativeNav=document.querySelector('.header .navigation-wrapper .sf-menu');
 if(nativeNav&&!document.querySelector('.gr-nav')){
  var nav=el('nav','gr-nav');nav.setAttribute('aria-label','קטגוריות החנות');
  nativeNav.querySelectorAll(':scope > li > a').forEach(function(a){var l=document.createElement('a');l.href=a.href;l.textContent=a.textContent.trim();
   var p=decodeURIComponent(l.pathname);if(p===decodeURIComponent(location.pathname))l.setAttribute('aria-current','page');nav.append(l);});
  nativeNav.closest('.container').append(nav);
 }
 var heroSec=document.querySelector('#banners_module_52627');
 if(heroSec&&!heroSec.dataset.gr){heroSec.dataset.gr='1';
  var prods=[['54ed81fd2918b237afd138b03d0f4515ac7e26e4.jpeg','שמפו רצפות גולדן','p1'],['a51069d42a1b7bc9e354da30c864f9c4282108f7.jpg','נוזל כביסה','p2'],['23e8fc7955e78eec65053ec17228ba51fc2af64f.jpeg','אקונומיקה גולדן','p3'],['36515c4e0f98e4c5dfbfa69a03b4503542385540.jpg','נוזל כלים','p4'],['cf4c79d780710c5cc9c99aa1a81ed8791b205a64.jpeg','מנקה אסלות','p5'],['2a9ed3c04e728e274074816d6059b7f30dc11ca9.jpeg','פותח סתימות','p6']];
  heroSec.innerHTML='<div class="gr-hero"><div class="gr-hero-red"><div class="gr-hero-copy">'+
   '<span class="gr-hero-mark">'+LOGO+'</span><div class="gr-hero-words"><h1><span class="gr-hero-brand">GOLDEN</span><span class="gr-hero-title">מוצרי ניקיון לבית</span></h1>'+
   '<span class="gr-hero-pill">איכות, ניקיון וריח מושלם</span><span class="gr-hero-since"><i></i>SINCE 1964<i></i></span>'+
   '<a class="gr-btn gr-btn-light" href="#gr-cats">לכל המוצרים</a></div></div></div>'+
   '<div class="gr-hero-shelf">'+prods.map(function(p){return '<img class="gr-bottle '+p[2]+'" src="'+img(p[0],500,700)+'" alt="'+p[1]+'" loading="eager">';}).join('')+'</div>'+
   '<span class="gr-bubble b1"></span><span class="gr-bubble b2"></span><span class="gr-bubble b3"></span></div>';
 }
 if(heroSec&&!document.querySelector('.gr-features')){
  var f=el('section','gr-features','<div class="gr-wrap">'+
   '<div>'+I.crown+'<span><b>מסורת ואמינות</b>מאז 1964</span></div>'+
   '<div>'+I.shield+'<span><b>איכות גבוהה</b>מוצרים בטוחים ויעילים</span></div>'+
   '<div>'+I.card+'<span><b>תשלום מאובטח</b>בכרטיסי אשראי</span></div>'+
   '<div>'+I.pin+'<span><b>איסוף או משלוח</b>איסוף עצמי מהמפעל או משלוח עד הבית</span></div></div>');
  heroSec.after(f);
 }
 var intro=document.querySelector('#short_content_section_55579');
 if(intro){intro.id='gr-cats-intro';intro.innerHTML='<div class="gr-wrap"><div class="gr-head" id="gr-cats"><h2>קונים לפי קטגוריה</h2><span>כל מה שהבית צריך, במקום אחד</span></div></div>';}
 document.querySelectorAll('.homefeatured_category .media-link').forEach(function(a){
  var im=a.querySelector('img'),t=a.querySelector('.caption-title');if(!im||!t)return;var name=t.textContent.trim();
  var src=(im.dataset.src||im.src).replace(/\/image\/upload\/.*?\/(clients\/.*)/,'/image/upload/c_pad,b_white,w_500,h_500/$1');
  var i2=document.createElement('img');i2.src=src;i2.alt='';i2.loading='lazy';
  var frame=el('span','gr-cat-img');frame.append(i2);var label=el('span','gr-cat-name',name);
  a.className='gr-cat';a.replaceChildren(frame,label);
 });
 /* categories carousel + business category */
 var catSec=document.querySelector('.homefeatured_category');
 if(catSec&&!catSec.dataset.grs){var row=catSec.querySelector('.flex.flex-wrap');
  if(row&&row.children.length){catSec.dataset.grs='1';
   var hasBiz=[].some.call(row.querySelectorAll('.gr-cat-name'),function(n){return n.textContent.trim()==='לעסקים';});
   if(!hasBiz){var w=row.children[0].cloneNode(true);var ba=w.querySelector('a.gr-cat');if(ba){ba.href='/לעסקים/';var bi=ba.querySelector('img');if(bi)bi.src=CDN+'c_pad,b_white,w_500,h_500/clients/149996/ff8dd9a48ec67b4165a73de2012d607492bd9090.jpg';var bn=ba.querySelector('.gr-cat-name');if(bn)bn.textContent='לעסקים';row.append(w);}}
   row.classList.add('gr-cat-track');var car=el('div','gr-cat-carousel');row.before(car);car.append(row);
   var chev=function(d){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';};
   var pv=el('button','gr-cat-arrow gr-prev',chev('M9 6l6 6-6 6'));pv.type='button';pv.setAttribute('aria-label','הקודם');
   var nx=el('button','gr-cat-arrow gr-next',chev('M15 6l-6 6 6 6'));nx.type='button';nx.setAttribute('aria-label','הבא');
   pv.onclick=function(){row.scrollBy({left:row.clientWidth*0.9,behavior:'smooth'});};
   nx.onclick=function(){row.scrollBy({left:-row.clientWidth*0.9,behavior:'smooth'});};
   car.append(pv,nx);
  }
 }
 document.querySelectorAll('.latest-section,.product_slide_module').forEach(function(s){
  var title=s.querySelector('.section-title');
  if(title&&!s.dataset.gr){s.dataset.gr='1';
   var isLatest=s.classList.contains('latest-section');
   var head=el('div','gr-head gr-head-row','<h2>'+(isLatest?'המוצרים המובילים שלנו':'קולקציית הכביסה')+'</h2><a href="'+(isLatest?'#gr-cats':'/כביסה/')+'">'+(isLatest?'לכל הקטגוריות':'לכל מוצרי הכביסה')+I.arrow+'</a>');
   title.replaceWith(head);
  }
  s.querySelectorAll('.product-item').forEach(function(p){var im=p.querySelector('img');var card=p.querySelector('.thumbnail');if(card)card.classList.add('gr-card');
   if(im){var clean=(im.dataset.src||im.src).replace(/\/image\/upload\/.*?\/(clients\/.*)/,'/image/upload/c_fit,w_600,h_600/$1');im.src=clean;im.dataset.src=clean;im.removeAttribute('srcset');}});
 });
 var ch=document.querySelector('.titles .page-header');
 if(ch&&!ch.dataset.gr){ch.dataset.gr='1';var h1=ch.querySelector('h1');var D={'כביסה':'נוזלי כביסה, מבשמים ומסירי כתמים – כביסה נקייה וריחנית בכל פעם.','ניקוי רצפות':'שמפו רצפות בריחות שונים, מבשמים וג׳ל – לבית נקי ומבושם.','ניקוי כלים':'נוזלי כלים ומשחות כלים – כלים נקיים ומבריקים בקלות.','חומרי ניקוי רב־תכליתיים':'מוצרים לכל משטח ולכל פינה בבית, כולל מסירי שומן.','אקונומיקה':'אקונומיקה וכלור לניקוי וחיטוי. יש להשתמש לפי ההוראות שעל האריזה.','שירותים ואמבטיות':'מוצרים לניקוי השירותים והאמבטיה – מנקה אסלות, חומצת מלח ופותח סתימות.','לעסקים':'אריזות גדולות וחסכוניות למסעדות, משרדים, מוסדות וחברות ניקיון. להזמנות גדולות: 054-5837315.'};
  if(h1&&D[h1.textContent.trim()])ch.append(el('p','gr-cat-desc',D[h1.textContent.trim()]));}
 var foot=document.querySelector('.footer');
 if(foot&&!document.querySelector('.gr-foot-brand')){
  foot.prepend(el('div','gr-foot-brand','<div class="gr-wrap"><span class="gr-foot-logo">'+LOGO+'<span><b>GOLDEN</b><small>מוצרי ניקיון לבית · SINCE 1964</small></span></span>'+
  '<span class="gr-foot-info"><a href="tel:'+TEL+'">'+I.phone+'<b dir="ltr">'+PHONE+'</b></a><span>'+I.pin+'איסוף עצמי מהמפעל או משלוח</span><span>'+I.card+'תשלום מאובטח</span></span></div>'));
 }
 /* site credit */
 if(foot&&!document.querySelector('.gr-credit')){foot.append(el('div','gr-credit','האתר נבנה ועוצב על ידי <b>פארס עלי נאסר</b>'));}
 /* bundle badge */
 document.querySelectorAll('.product-item').forEach(function(p){var h=p.querySelector('.caption h3, .caption-title');var card=p.querySelector('.thumbnail');if(h&&card&&/^מארז/.test(h.textContent.trim())&&!card.querySelector('.gr-badge')){card.style.position='relative';card.insertAdjacentHTML('afterbegin','<span class="gr-badge">מארז חיסכון</span>');}});
 /* first-order coupon popup */
 try{if(!localStorage.getItem('gr_pop_v1')&&!/checkout|cart|login|account/.test(location.pathname)){setTimeout(function(){if(document.querySelector('.gr-pop'))return;var pop=el('div','gr-pop','<div class="gr-pop-box" role="dialog" aria-modal="true" aria-label="הנחה לקנייה ראשונה"><button class="gr-pop-x" aria-label="סגירה">×</button><span class="gr-pop-mark">'+LOGO+'</span><b>5% הנחה</b><p>על הקנייה הראשונה שלכם ב-Golden</p><div class="gr-pop-code"><span dir="ltr">GOLDEN5</span><button class="gr-pop-copy">העתקת קוד</button></div><small>מזינים את הקוד בעמוד התשלום</small><button class="gr-pop-go">להתחיל לקנות</button></div>');document.body.append(pop);var close=function(){pop.remove();try{localStorage.setItem('gr_pop_v1','1')}catch(e){}};pop.addEventListener('click',function(e){if(e.target===pop)close();});pop.querySelector('.gr-pop-x').onclick=close;pop.querySelector('.gr-pop-go').onclick=close;pop.querySelector('.gr-pop-copy').onclick=function(){var b=this;try{navigator.clipboard.writeText('GOLDEN5');}catch(e){}b.innerHTML='הועתק &#10003;';};},2000);}}catch(e){}
}

/* unit price + disclaimer on product page */
var GR_SIZES=[['נוזל כביסה',2,'ליטר'],['מבשם כביסה',750,'מ"ל'],['שמפו רצפות גולדן',3.5,'ליטר'],['אקונומיקה מבושם',4,'ליטר'],['אקונומיקה סמיכה',4,'ליטר'],['גיל לניקוי רצפות',1,'ליטר']];
function grUnit(){try{
var h=document.querySelector('.product-single h1.product-title');if(!h||document.querySelector('.gr-unit'))return;
var name=h.textContent.trim();var amt=null,unit=null;
var m=name.match(/(\d+(?:[.,]\d+)?)\s*(ליטר|מ"ל|מ״ל|מל|גרם|ק"ג|ק״ג|קג|קילו)/);if(m){amt=parseFloat(m[1].replace(',','.'));unit=m[2];}
else if(name.indexOf('מארז')!==0){for(var k=0;k<GR_SIZES.length;k++){if(name.indexOf(GR_SIZES[k][0])===0){amt=GR_SIZES[k][1];unit=GR_SIZES[k][2];break;}}}
var box=document.createElement('div');box.className='gr-unit';var html='';
if(amt&&unit){var u=unit;if(/^(מ"ל|מ״ל|מל)$/.test(u))u='מ"ל';if(/^(ק"ג|ק״ג|קג|קילו)$/.test(u))u='ק"ג';
html+='<div class="gr-size">'+String(amt).replace(/\.0$/,'')+' '+u+'</div>';
var pi=document.querySelector('.product-single .price_details');var price=pi?parseFloat(pi.getAttribute('data-numeric-price')):NaN;
if(price>0){var per,lbl;if(u==='ליטר'){per=price/amt;lbl='ל-1 ליטר';}else if(u==='ק"ג'){per=price/amt;lbl='ל-1 ק"ג';}else if(u==='מ"ל'){per=price/amt*100;lbl='ל-100 מ"ל';}else{per=price/amt*100;lbl='ל-100 גרם';}
html+='<div class="gr-per">₪'+per.toFixed(2)+' '+lbl+'</div>';}}
box.innerHTML=html;if(html)h.insertAdjacentElement('afterend',box);
var desc=document.querySelector('.product-single #tab-description');
if(desc&&!document.querySelector('.gr-disc')){var d=document.createElement('div');d.className='gr-disc';d.textContent='יש לקרוא את התווית המופיעה על גבי המוצר לפני כל שימוש. בנוסף, אין להסתמך על הפירוט המופיע באתר שכן ייתכנו טעויות, אי התאמות וטעויות סופר. הנתונים המדויקים מופיעים רק על גבי המוצר.';desc.appendChild(d);}
}catch(e){}}
/* HERO ANIM v1: rising soap bubbles */
function grHeroFx(){try{var h=document.querySelector('.gr-hero');if(!h||h.querySelector('.gr-bubbles'))return;var b=document.createElement('div');b.className='gr-bubbles';var html='';for(var i=0;i<10;i++){var sz=10+Math.round(Math.random()*30);var left=Math.round(Math.random()*95);var dur=(7+Math.random()*7).toFixed(1);var del=(-Math.random()*12).toFixed(1);var dx=Math.round(Math.random()*60-30);html+='<i style="width:'+sz+'px;height:'+sz+'px;left:'+left+'%;animation-duration:'+dur+'s;animation-delay:'+del+'s;--dx:'+dx+'px"></i>';}b.innerHTML=html;h.appendChild(b);}catch(e){}}
function grAddr(){try{var ul=document.querySelector('.footer-about-us .widget-categories ul');if(!ul||ul.querySelector('.gr-addr'))return;var li=document.createElement('li');li.className='gr-addr';li.innerHTML='<a href="https://waze.com/ul?ll=32.7248908,35.2867508&navigate=yes" target="_blank" rel="noopener">רחוב 7079, אזור התעשייה ריינה</a>';ul.appendChild(li);}catch(e){}}
function grCookie(){try{if(localStorage.getItem('gr_ck')==='1')return;}catch(e){}if(document.getElementById('gr-ck'))return;var st=document.createElement('style');st.textContent='#gr-ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:99990;max-width:720px;margin:0 auto;background:#1c1416;color:#fff;border-top:3px solid #c8102e;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.35);padding:12px 16px;display:flex;align-items:center;gap:12px;direction:rtl;font-size:14px;line-height:1.5;animation:grCkIn .4s ease-out}#gr-ck p{margin:0;flex:1}#gr-ck a{color:#ffd166;text-decoration:underline}#gr-ck button{background:#c8102e;color:#fff;border:0;border-radius:8px;padding:8px 20px;font-weight:700;cursor:pointer;white-space:nowrap;font-size:14px}#gr-ck button:hover{background:#a50d26}@keyframes grCkIn{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}html.gr-ck-on .whatsapp-button{bottom:96px!important;transition:bottom .3s}@media(max-width:600px){#gr-ck{left:0;right:0;bottom:0;max-width:none;border-radius:16px 16px 0 0;border-top-width:3px;padding:12px 14px calc(12px + env(safe-area-inset-bottom));font-size:13px;gap:10px;box-shadow:0 -6px 20px rgba(0,0,0,.3)}#gr-ck button{padding:9px 16px}html.gr-ck-on .whatsapp-button{bottom:110px!important}}';document.head.appendChild(st);var d=document.createElement('div');d.id='gr-ck';d.setAttribute('role','dialog');d.setAttribute('aria-label','הודעת עוגיות');d.innerHTML='<p>האתר משתמש בעוגיות (Cookies) לשיפור חוויית הגלישה. <a href="/privacy-policy/">למדיניות הפרטיות</a></p><button type="button">אישור</button>';d.querySelector('button').onclick=function(){try{localStorage.setItem('gr_ck','1');}catch(e){}d.remove();document.documentElement.classList.remove('gr-ck-on');};document.body.appendChild(d);document.documentElement.classList.add('gr-ck-on');}
function grKg(nm){nm=(nm||'').replace(/\s+/g,' ').trim();if(nm.indexOf('מארז')===0)return 3.2;var m=nm.match(/(\d+(?:\.\d+)?)\s*(ליטר|מ"ל|מל|ק"ג|קג|גרם)/),q=0,u='';if(m){q=parseFloat(m[1]);u=m[2];}else{var M=[['נוזל כביסה',2,'ליטר'],['מבשם כביסה',750,'מל'],['שמפו רצפות גולדן',3.5,'ליטר'],['אקונומיקה',4,'ליטר'],['גיל לניקוי רצפות',1,'ליטר']];for(var i=0;i<M.length;i++){if(nm.indexOf(M[i][0])===0){q=M[i][1];u=M[i][2];break;}}}if(!u)return 1.5;if(u==='מ"ל'||u==='מל'){q=q/1000;u='ליטר';}if(u==='גרם'){q=q/1000;u='קג';}if(u==='ליטר')return q*1.05+(q>=10?0.6:0.1);return q+(q>=10?0.5:0.1);}
function grFmt(k){return (Math.round(k*10)/10).toString();}
function grBig(){try{
var css=document.createElement('style');css.textContent='.gr-w{font-size:13px;color:#555;margin-top:2px}.gr-18note{margin:10px 0;padding:10px 12px;border-radius:10px;background:#fff4f4;border:1px solid #f1b5bd;color:#7a0c1c;font-size:14px;line-height:1.6}.gr-18note b{color:#c8102e}#gr-wbox{margin:12px 0;padding:10px 12px;border-radius:10px;background:#f6f6f6;font-size:14px}#gr-wbox .gr-wtrack{height:8px;border-radius:6px;background:#e3e3e3;margin-top:6px;overflow:hidden}#gr-wbox .gr-wfill{height:100%;border-radius:6px;background:#2e9d4f;transition:width .3s}#gr-wbox.gr-over .gr-wfill{background:#c8102e}#gr-wbox.gr-over b{color:#c8102e}#gr-18warn{margin:12px 0;padding:12px 14px;border-radius:10px;background:#c8102e;color:#fff;font-size:15px;line-height:1.6;font-weight:600}#button-payment.gr-blocked{opacity:.45;pointer-events:none}';document.head.appendChild(css);
var h=document.querySelector('.product-single h1.product-title');
if(h&&!document.querySelector('.gr-w')){var w0=document.createElement('div');w0.className='gr-w';w0.textContent='משקל: כ-'+grFmt(grKg(h.textContent))+' ק"ג';var u=document.querySelector('.gr-unit');if(u)u.appendChild(w0);else h.insertAdjacentElement('afterend',w0);}
if(h&&h.textContent.indexOf('18 ליטר')>-1&&!document.querySelector('.gr-18note')){var n=document.createElement('div');n.className='gr-18note';n.innerHTML='&#128666; <b>במשלוח עד הבית:</b> עד 20 ק"ג בהזמנה – גלון אחד.<br>&#127981; <b>באיסוף עצמי מהמפעל:</b> ללא הגבלה.';var u2=document.querySelector('.gr-unit');(u2||h).insertAdjacentElement('afterend',n);}
if(location.href.indexOf('checkout')<0)return;
function tot(){var rows=document.querySelectorAll('#cart_table .product_tr');var t=0;rows.forEach(function(r){var nm=(r.querySelector('.product__description__name')||{}).textContent||'';var q=parseInt((r.querySelector('.product-thumbnail__quantity')||{}).textContent||'1',10)||1;t+=grKg(nm)*q;});return rows.length?t:-1;}
function isDel(){var sel=document.querySelector('input[name=shipping_method]:checked');if(!sel)return false;var lab=(sel.closest('label,li,div')||{}).textContent||'';return lab.indexOf('איסוף עצמי')<0;}
function chk(){var b=document.getElementById('button-payment');if(!b)return;var t=tot();if(t<0)return;var box=document.getElementById('gr-wbox');if(!box){box=document.createElement('div');box.id='gr-wbox';var row=b.parentNode;row.parentNode.insertBefore(box,row);}var over=t>20;box.className=over?'gr-over':'';var pct=Math.min(100,t/20*100);var html='&#128230; משקל ההזמנה: <b>'+grFmt(t)+' ק"ג</b> מתוך 20 ק"ג למשלוח עד הבית<div class="gr-wtrack"><div class="gr-wfill" style="width:'+pct+'%"></div></div>';if(box.getAttribute('data-h')!==html){box.innerHTML=html;box.setAttribute('data-h',html);}var w=document.getElementById('gr-18warn');if(over&&isDel()){if(!w){w=document.createElement('div');w.id='gr-18warn';var row2=b.parentNode;row2.parentNode.insertBefore(w,row2);}var wh='&#9888; משקל ההזמנה '+grFmt(t)+' ק"ג. במשלוח עד הבית ניתן עד 20 ק"ג. הסירו מוצרים או בחרו איסוף עצמי מהמפעל.';if(w.getAttribute('data-h')!==wh){w.innerHTML=wh;w.setAttribute('data-h',wh);}b.classList.add('gr-blocked');b.disabled=true;}else{if(w)w.remove();if(b.classList.contains('gr-blocked')){b.classList.remove('gr-blocked');b.disabled=false;}}}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#button-payment');if(t&&tot()>20&&isDel()){e.preventDefault();e.stopImmediatePropagation();chk();}},true);
setInterval(chk,700);chk();
}catch(e){}}
function grWa(){try{var WA='https://wa.me/972545837315';document.querySelectorAll('a[href^="tel:"]').forEach(function(a){if(a.getAttribute('href').replace(/\D/g,'').indexOf('545837315')<0)return;a.setAttribute('href',WA);a.setAttribute('target','_blank');a.setAttribute('rel','noopener');a.setAttribute('aria-label','שליחת הודעה בוואטסאפ');var sv=a.querySelector('svg');if(sv){var ic=document.createElement('i');ic.className='fab fa-whatsapp gr-wa-ic';sv.replaceWith(ic);}var sp=a.querySelector('span');if(sp&&sp.firstChild&&sp.firstChild.nodeType===3&&sp.firstChild.textContent.indexOf('שירות לקוחות')>-1){sp.firstChild.textContent='הודעות בוואטסאפ ';}if(!a.querySelector('b')&&/^\s*0?54/.test(a.textContent)){a.textContent='וואטסאפ: 054-5837315';}});document.querySelectorAll('.media-body').forEach(function(mb){var st0=mb.querySelector('strong');if(!st0||st0.textContent.trim()!=='טלפון:'||mb.textContent.indexOf('545837315')<0)return;mb.innerHTML='<strong>וואטסאפ (הודעות בלבד):</strong><br><a href="'+WA+'" target="_blank" rel="noopener" dir="ltr">054-5837315</a>';var ic=mb.parentElement.querySelector('i.fa-phone');if(ic)ic.className='fab fa-whatsapp';});var st=document.getElementById('gr-wa-st');if(!st){st=document.createElement('style');st.id='gr-wa-st';st.textContent='.gr-wa-ic{font-size:18px;margin-inline-end:6px;vertical-align:middle}';document.head.appendChild(st);}}catch(e){}}
function run(){try{ready();}catch(e){}grUnit();grHeroFx();grWa();setTimeout(grWa,1500);grBig();grCookie();grAddr();document.documentElement.classList.add('gr-ready');}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
