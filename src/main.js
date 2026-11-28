import './style.css';
// GitHub Pages project path is handled by the router below.
import {collection,artworks,posts} from './data.js';
const app=document.querySelector('#app');
const state={filter:'all',cart:[],detail:'art',menu:false};
const BASE='/inamora-art-test';
const path=()=>decodeURI(location.pathname.startsWith(BASE)?location.pathname.slice(BASE.length)||'/':location.pathname);
const money=(a)=>a.price===null?'Цена по запросу':new Intl.NumberFormat( 'ru-RU',{style:'currency',currency:a.currency,maximumFractionDigits:0}).format(a.price);
const logo=()=>`<a class="logo" href="/" aria-label="INAMORA ART — главная"><svg viewBox="0 0 30 30" aria-hidden="true">${[[0,0],[1,0],[2,0],[0,1],[2,1],[1,2],[2,2]].map(([x,y])=>`<rect x="${1+x*10}" y="${1+y*10}" width="8" height="8"/>`).join('')}</svg><span><strong>inamora</strong><small>CONTEMPORARY ART</small></span></a>`;
const previewImage=new Image();
previewImage.src=artworks[0].image;
const canvas=(a,klass='')=>`<canvas class="pixel-art ${klass}" data-seed="${a.seed}" aria-label="Демонстрационный образ картины ${a.title}"></canvas>`;
function header(){return `<header class="header"><div class="wrap header-inner">${logo()}<button class="menu-button" data-action="menu" aria-label="Открыть меню" aria-expanded="${state.menu}">МЕНЮ <span>${state.menu?'−':'+'}</span></button><nav class="nav ${state.menu?'open':''}" aria-label="Основная навигация"><a href="/artworks">КАРТИНЫ</a><a href="/about">ОБО МНЕ</a><a href="/journal">БЛОГ</a><a href="/contact">КОНТАКТЫ</a><a href="/bag">ИЗБРАННОЕ (${state.cart.length})</a></nav></div></header>`}
function footer(){return `<footer class="footer"><div class="wrap"><div class="footer-top"><div>${logo()}<p>Эстетика недозволенного.</p></div><div><a href="/artworks">Картины</a><a href="/about">О художнице</a><a href="/journal">Блог</a></div><div><a href="/contact">Контакты</a><a href="/information">Покупка и доставка</a></div></div><div class="footer-bottom"><span>© INAMORA ART 2026</span><span>СОВРЕМЕННОЕ АВТОРСКОЕ ИСКУССТВО</span></div></div></footer>`}
const sectionhead=(k,t,link,label)=>`<div class="section-head"><div><span class="eyebrow">${k}</span><h2>${t}</h2></div>${link?`<a class="text-link" href="${link}">${label} ↗</a>`:''}</div>`;
function card(a){return `<a class="art-card" href="/artworks/${a.id}"><div class="art-card-visual">${canvas(a)}</div><h3>${a.title}</h3><p>${a.medium} · ${a.size}</p><div class="art-card-bottom">${a.status==='sold'?'<strong class="sold">ПРОДАНО</strong><span>ЧАСТНАЯ КОЛЛЕКЦИЯ</span>':`<strong>${money(a)}</strong><span>${a.image?'ЭСКИЗ ↗':'В НАЛИЧИИ ↗'}</span>`}</div></a>`}
function gallery(items){return `<div class="art-grid">${items.map(card).join('')}</div>`}
function journalCards(){return `<div class="journal-grid">${posts.map((p,i)=>`<a class="journal-card" href="/journal/${p.slug}"><div class="journal-visual">${canvas(artworks[0])}</div><span class="eyebrow red">${p.date}</span><h3>${p.title}</h3><p>${p.description}</p><span class="text-link">ЧИТАТЬ ↗</span></a>`).join('')}</div>`}
function home(){return `<section class="hero wrap"><div class="hero-copy"><span class="eyebrow">Современное искусство / Коллекция 01</span><h1>Эстетика<br><em>недозволенного.</em></h1><p>Откровенность, скрытая за геометрией цвета. Авторская живопись на границе эротики, абстракции и цензуры.</p><a href="/artworks" class="button">СМОТРЕТЬ КАРТИНЫ ↗</a></div><div class="hero-art gallery-stage">${canvas(artworks[0],'hero-pixels')}<button class="replay-pixels" data-action="replay" aria-label="Повторить сборку картины">↻ Собрать заново</button><span class="image-index">PIXELISM / 007</span></div></section><section class="section wrap">${sectionhead('01 / КОЛЛЕКЦИЯ','Избранные работы','/artworks','ВСЕ КАРТИНЫ')}${gallery(artworks.slice(0,3))}</section><section class="immersive">${canvas(artworks[0],'immersive-canvas')}<div class="immersive-shade"></div><div class="immersive-copy"><span class="eyebrow">ИСКУССТВО ПИКСЕЛИЗМА</span><h2>Всё дело<br><em>в дистанции.</em></h2><a href="/artworks" class="light-link">ОТКРЫТЬ PIXELISM ↗</a></div></section><section class="about-teaser wrap"><div class="gallery-stage about-visual">${canvas(artworks[3])}<span class="image-index">ИЗ МАСТЕРСКОЙ</span></div><div class="about-copy"><span class="eyebrow">02 / ЗА ПРЕДЕЛАМИ ХОЛСТА</span><h2>Свобода видеть<br><em>по-своему.</em></h2><p>INAMORA ART – мой личный художественный проект. Пространство, в котором мне не нужно подстраиваться под чужие представления о прекрасном, правильном и допустимом.</p><a href="/about" class="text-link">О ХУДОЖНИЦЕ ↗</a></div></section><section class="section wrap journal-section">${sectionhead('03 / ДНЕВНИК МАСТЕРСКОЙ','Блог','/journal','ВСЕ ЗАПИСИ')}${journalCards()}</section>`}
function works(){let filtered=artworks.filter(a=>state.filter==='all'||a.status===state.filter);return `<section class="section wrap collection"><span class="eyebrow">КОЛЛЕКЦИЯ ${collection.number} / 2026</span><h1>${collection.title}</h1><p class="lead">${collection.subtitle}</p><div class="intro collection-statement">${collection.description.split("\n\n").map(p=>`<p>${p}</p>`).join("")}</div><div class="filter-row" aria-label="Фильтр картин">${[['all','Все работы'],['available','В наличии'],['sold','Продано']].map(([k,t])=>`<button data-filter="${k}" class="${state.filter===k?'active':''}" aria-pressed="${state.filter===k}">${t}</button>`).join('')}</div>${gallery(filtered)}</section>`}
function details(a){return `<div class="section wrap detail-page"><a class="text-link" href="/artworks">← ВСЕ КАРТИНЫ</a><div class="detail-grid"><div><div class="detail-visual gallery-stage ${state.detail}">${canvas(a)}</div><div class="thumbs">${[['art','Картина целиком'],['macro','Фактура'],['space','В интерьере']].map(([k,v])=>`<button data-detail="${k}" class="${state.detail===k?'active':''}">${v}</button>`).join('')}</div><p class="detail-disclaimer">${a.image?'Цифровой эскиз. Размер, наличие и фотографии оригинала уточняются.':'Демонстрационная визуализация. Фотографии оригинала появятся позже.'}</p></div><div class="detail-info"><span class="eyebrow">PIXELISM / ${a.code}</span><h1>${a.title}</h1><p>${a.description}</p><dl><div><dt>Материалы</dt><dd>${a.medium}</dd></div><div><dt>Размер</dt><dd>${a.size}</dd></div><div><dt>Год</dt><dd>${a.year}</dd></div><div><dt>Экземпляр</dt><dd>${a.image?'Планируемый оригинал':'Оригинал, единственный экземпляр'}</dd></div></dl>${a.status==='sold'?'<p class="sold detail-status">ПРОДАНО / ЧАСТНАЯ КОЛЛЕКЦИЯ</p><a class="button" href="/artworks">СМОТРЕТЬ КАРТИНЫ ↗</a>':`<p class="detail-price">${money(a)}</p><button class="button" data-add="${a.id}">УЗНАТЬ О ПОКУПКЕ ↗</button>`}<details><summary>ОПЛАТА И ДОСТАВКА</summary><p>Условия оплаты и доставки будут опубликованы перед запуском.</p></details></div></div></div>`}
function about(){return `<section class="about-teaser wrap about-page"><div class="gallery-stage about-visual">${canvas(artworks[3])}</div><div class="about-copy"><span class="eyebrow">ХУДОЖНИЦА / INAMORA</span><h1>Свобода видеть<br><em>по-своему.</em></h1><p>INAMORA ART – мой личный художественный проект. Пространство, в котором мне не нужно подстраиваться под чужие представления о прекрасном, правильном и допустимом.</p><p>Мне интересно работать с противоречиями. Находить красивое в неоднозначном, соединять откровенность и сдержанность, превращать привычное в неожиданное.</p><p>Моя первая коллекция PIXELISM – эксперимент с визуальной цензурой. Попытка понять, насколько наше восприятие зависит от формы, в которой нам преподносят содержание.</p><p>Мне не хочется диктовать зрителю, что он должен увидеть или почувствовать. У каждого свой взгляд, свой опыт и свои границы дозволенного.</p><p>Именно это делает искусство интересным.</p><a class="text-link" href="/artworks">СМОТРЕТЬ КОЛЛЕКЦИЮ ↗</a></div></section>`}
function journal(){return `<section class="section wrap"><span class="eyebrow">NOTES ИЗ МАСТЕРСКОЙ</span><h1 class="page-title">Блог</h1><p class="intro">Заметки об искусстве, процессе и жизни между картинами.</p>${journalCards()}</section>`}
function article(p){return `<article class="reading"><a class="text-link" href="/journal">← БЛОГ</a><span class="eyebrow red block">${p.date}</span><h1>${p.title}</h1><div class="article-image">${canvas(artworks[0])}</div>${p.body.map(s=>s.startsWith("## ")?`<h2>${s.slice(3)}</h2>`:`<p>${s}</p>`).join('')}</article>`}
function bag(){return `<section class="reading"><span class="eyebrow">ВЫБРАННЫЕ РАБОТЫ</span><h1>Ваше избранное</h1>${state.cart.length?state.cart.map(id=>{let a=artworks.find(x=>x.id===id);return `<div class="bag-line">${canvas(a)}<div><h3>${a.title}</h3><p>${a.code}</p></div><button data-remove="${a.id}">УБРАТЬ ×</button></div>`}).join('')+`<p class="notice">Здесь собраны понравившиеся вам работы. Это не заказ и не бронь. Оплата пока недоступна.</p><a class="button" href="/contact">СВЯЗАТЬСЯ ПО ПОВОДУ КАРТИН ↗</a>`:'<p>Вы пока не выбрали ни одной картины.</p><a href="/artworks" class="button">СМОТРЕТЬ КАРТИНЫ ↗</a>'}</section>`}
function contact(){return `<section class="reading"><span class="eyebrow">НА СВЯЗИ</span><h1>Поговорим<br><em>об искусстве.</em></h1><p>Для вопросов о картинах, приобретении и сотрудничестве.</p><div class="notice">Форма связи появится после настройки адреса электронной почты и сервиса отправки сообщений. Сейчас сообщения с сайта не отправляются.</div><a href="/artworks" class="text-link">СМОТРЕТЬ КАРТИНЫ ↗</a></section>`}
function info(){return `<section class="reading"><h1>Покупка и доставка</h1><p>Здесь появятся проверенные условия покупки, международной доставки, оплаты и возврата работ до публичного запуска.</p></section>`}
function route(){let p=path().replace(/\/$/,'')||'/';let a=p.match(/^\/artworks\/(px-\d+)$/);if(a){let work=artworks.find(x=>x.id===a[1]);return work?details(work):notFound()}if(p==='/')return home();if(p==='/artworks')return works();if(p==='/about')return about();if(p==='/journal')return journal();if(p==='/contact')return contact();if(p==='/bag')return bag();if(p==='/information')return info();if(p.startsWith('/journal/')){let post=posts.find(x=>x.slug===p.split('/')[2]);return post?article(post):notFound()}return notFound()}
function notFound(){return '<section class="reading"><h1>Страница не найдена</h1><a class="text-link" href="/">НА ГЛАВНУЮ ↗</a></section>'}
function navigate(to){history.pushState({},'',BASE+to);state.menu=false;state.detail='art';window.scrollTo(0,0);render()}
function paint(c){const a=artworks.find(x=>x.seed===Number(c.dataset.seed))||artworks[0];if(a.image){c.width=400;c.height=300;c.getContext('2d').drawImage(previewImage,0,0);return;}let ctx=c.getContext('2d'),w=360,h=480,s=12;c.width=w;c.height=h;for(let y=0;y<h/s;y++)for(let x=0;x<w/s;x++){let u=x/(w/s),v=y/(h/s),z=.48+.23*Math.sin(u*8+v*5+a.seed)+.17*Math.cos(v*9-u*4+a.seed)+.1*Math.sin(u*17+v*12),noise=Math.sin(x*127.1+y*311.7+a.seed*21)*43758.5453;noise-=Math.floor(noise);let k=Math.max(0,Math.min(a.palette.length-1,Math.floor((z+(noise-.5)*.15)*a.palette.length)));ctx.fillStyle=a.palette[k];ctx.fillRect(x*s,y*s,s,s);ctx.fillStyle='#ffffff13';ctx.fillRect(x*s,y*s,s,1);ctx.fillStyle='#00000012';ctx.fillRect(x*s+s-1,y*s,1,s)}}
let heroFrame=0, heroSeen=false, assembling=false;
function assembleHero(){
  const canvas=document.querySelector('.hero-pixels');
  if(!canvas)return;
  cancelAnimationFrame(heroFrame);
  assembling=false;
  paint(canvas);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  assembling=true;
  const source=document.createElement('canvas');source.width=canvas.width;source.height=canvas.height;
  source.getContext('2d').drawImage(canvas,0,0);
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,s=canvas.width===400?14:12;
  const cells=[];
  for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){
    const a=Math.sin(x*12.9898+y*78.233)*43758.5453,r=a-Math.floor(a);
    cells.push({x,y,dx:Math.sin(x*1.7+y*.91)*100,dy:Math.cos(x*.71-y*1.3)*115,delay:r*420});
  }
  let start;
  function frame(now){
    if(!canvas.isConnected)return;
    if(start===undefined)start=now;
    const elapsed=now-start;
    ctx.clearRect(0,0,w,h);
    for(const p of cells){
      const t=Math.max(0,Math.min(1,(elapsed-p.delay)/1150)),e=1-Math.pow(1-t,3);
      ctx.globalAlpha=.15+.85*e;
      ctx.drawImage(source,p.x,p.y,Math.min(s,w-p.x),Math.min(s,h-p.y),p.x+p.dx*(1-e),p.y+p.dy*(1-e),Math.min(s,w-p.x),Math.min(s,h-p.y));
    }
    ctx.globalAlpha=1;
    if(elapsed<1570)heroFrame=requestAnimationFrame(frame);else {paint(canvas);assembling=false;}
  }
  heroFrame=requestAnimationFrame(frame);
}
function bindHeroPointer(){
 const canvas=document.querySelector('.hero-pixels');
 if(!canvas||!matchMedia('(hover: hover) and (pointer: fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const source=document.createElement('canvas');source.width=canvas.width;source.height=canvas.height;source.getContext('2d').drawImage(canvas,0,0);
 const ctx=canvas.getContext('2d'),s=canvas.width===400?14:12,cells=[];
 for(let y=0;y<canvas.height;y+=s)for(let x=0;x<canvas.width;x+=s)cells.push({x,y,dx:0,dy:0});
 let pointer=null,frame=0;
 function tick(){
  frame=0;if(!canvas.isConnected||assembling)return;
  let moving=false;ctx.clearRect(0,0,canvas.width,canvas.height);
  for(const p of cells){
   let dx=0,dy=0;
   if(pointer){const x=p.x+s/2-pointer.x,y=p.y+s/2-pointer.y,d=Math.hypot(x,y);if(d<65&&d>0.01){const force=13*Math.pow(1-d/65,1.4);dx=x/d*force;dy=y/d*force;}}
   p.dx+=(dx-p.dx)*.19;p.dy+=(dy-p.dy)*.19;
   if(Math.abs(dx-p.dx)+Math.abs(dy-p.dy)>.08)moving=true;
   ctx.drawImage(source,p.x,p.y,Math.min(s,canvas.width-p.x),Math.min(s,canvas.height-p.y),p.x+p.dx,p.y+p.dy,Math.min(s,canvas.width-p.x),Math.min(s,canvas.height-p.y));
  }
  if(moving)frame=requestAnimationFrame(tick);else if(!pointer)paint(canvas);
 }
 function schedule(){if(!frame&&!assembling)frame=requestAnimationFrame(tick);}
 canvas.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||assembling)return;const r=canvas.getBoundingClientRect();pointer={x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};schedule();});
 canvas.addEventListener('pointerleave',()=>{pointer=null;schedule();});
}
function render(){app.innerHTML=header()+'<main id="main">'+route()+'</main>'+footer();document.querySelectorAll('canvas.pixel-art').forEach(paint);assembling=false;bindHeroPointer();if(document.querySelector('.hero-pixels')&&!heroSeen){heroSeen=true;assembleHero();}document.querySelectorAll('a[href^="/"]').forEach(a=>{const to=a.getAttribute('href');a.href=BASE+to;a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(to)})});}
document.addEventListener('click',e=>{let b=e.target.closest('[data-action],[data-filter],[data-detail],[data-add],[data-remove]');if(!b)return;if(b.dataset.action==='replay'){assembleHero();return;}if(b.dataset.action==='menu'){state.menu=!state.menu;render()}if(b.dataset.filter){state.filter=b.dataset.filter;render()}if(b.dataset.detail){state.detail=b.dataset.detail;render()}if(b.dataset.add){if(!state.cart.includes(b.dataset.add))state.cart.push(b.dataset.add);navigate('/bag')}if(b.dataset.remove){state.cart=state.cart.filter(id=>id!==b.dataset.remove);render()}});
window.addEventListener('popstate',()=>{state.menu=false;render()});previewImage.decode().then(render).catch(()=>{artworks[0].image=null;artworks[0].palette=artworks[1].palette;render()});