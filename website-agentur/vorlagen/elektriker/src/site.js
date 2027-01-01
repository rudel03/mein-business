(function(){
'use strict';
var D=window.SITE;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function money(n){return '£'+String(n).replace(/\B(?=(\d{3})+$)/g,',')}

/* header: services panel and mobile menu */
function header(){
  var top=$('.top'),nav=$('.nav'),burger=$('.burger'),sb=$('.nav>button'),mega=$('.mega');
  if(!top||top.dataset.ready)return;top.dataset.ready=1;
  function setMega(o){sb.setAttribute('aria-expanded',o);mega.hidden=!o}
  function setMenu(o){
    nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);
    burger.setAttribute('aria-label',o?'Close menu':'Open menu');
    document.documentElement.style.overflow=o?'hidden':'';
    nav.style.setProperty('--navtop',top.getBoundingClientRect().bottom+'px');
  }
  sb.addEventListener('click',function(){setMega(mega.hidden)});
  burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    if(!mega.hidden){setMega(false);sb.focus()}
    else if(nav.classList.contains('open')){setMenu(false);burger.focus()}
  });
  document.addEventListener('click',function(e){
    if(!mega.hidden&&!nav.contains(e.target))setMega(false);
    if(e.target.closest&&e.target.closest('.nav a')){setMega(false);setMenu(false)}
  });
  top.addEventListener('focusout',function(e){if(e.relatedTarget&&!nav.contains(e.relatedTarget)&&!mega.hidden&&!nav.classList.contains('open'))setMega(false)});
}

/* hero light switch */
function lights(root){
  var hero=$('.hero',root);if(!hero)return;
  var b=$('.plate',hero),on=$('.say-on',hero),off=$('.say-off',hero),tip=$('.switch-tip',hero);
  var img=$('.pic-off',hero);if(img&&img.dataset.src){img.src=img.dataset.src;img.removeAttribute('data-src')}
  b.addEventListener('click',function(){
    var isOn=b.getAttribute('aria-checked')==='true';
    b.setAttribute('aria-checked',!isOn);
    hero.classList.toggle('off',isOn);on.hidden=isOn;off.hidden=!isOn;
    tip.textContent=isOn?'Put the lights back on':'Turn the lights off';
  });
}

/* the bottom bar waits until the hero buttons have scrolled away */
var eye;
function dock(root){
  var d=$('.dock'),h=$('.hero .btns',root);if(eye)eye.disconnect();
  if(!d)return;d.classList.toggle('away',!!h);
  if(h&&window.IntersectionObserver){eye=new IntersectionObserver(function(x){d.classList.toggle('away',x[0].isIntersecting||x[0].boundingClientRect.top>0)});eye.observe(h.closest('.hero-text'))}
  else if(h)d.classList.remove('away');
}

/* price finder */
function finder(root){
  var f=$('.finder form',root);if(!f)return;
  var out=$('.ticket',f.parentNode);
  function show(){
    var k=f.job.value,j=D.jobs[k],i=+f.size.value,p=j.prices?j.prices[i]:j.flat,range=Array.isArray(p);
    $$('input[name=size]',f).forEach(function(x){x.disabled=!j.prices});
    $('.size-note',f).textContent=j.prices?'':'This price is the same for any size of home.';
    $('.what',out).textContent=j.label+(j.prices?', '+D.sizes[i]:'');
    var a=$('.amount',out);a.textContent=range?money(p[0])+' to '+money(p[1]):(j.from?'from ':'')+money(p);
    a.classList.toggle('range',range||!!j.from);
    $('.vat',out).textContent=(range?'Guide price for an empty home. Fixed after a free visit. ':'')+(j.unit?'For the '+j.unit+'. ':'')+'VAT included.';
    $('.t-time',out).textContent=j.time[Math.min(i,j.time.length-1)];
    $('.t-cert',out).textContent=j.cert;$('.t-inc',out).textContent=j.includes;
    $('.t-go',out).href='/contact/?job='+k+(j.prices?'&size='+i:'');
    $('.t-more',out).href=j.url;
  }
  f.addEventListener('change',show);show();
}

/* postcode check */
function areas(root){
  var box=$('.areas',root);if(!box)return;
  var out=$('.pc-out',box),form=$('.pc',box);
  function pick(d){
    $$('.tile',box).forEach(function(t){t.setAttribute('aria-pressed',t.dataset.d===d)});
    var n=D.districts[d],a=D.ask[d],page=D.areaPages[d];
    if(n)out.innerHTML='<p><strong>Yes, we cover '+d+'.</strong> '+n+'. Same prices as everywhere else in Leeds.</p>'+(page?'<p>'+page.map(function(p){return '<a href="'+p[0]+'">Electrician in '+p[1]+'</a>'}).join('<br>')+'</p>':'');
    else if(a)out.innerHTML='<p><strong>'+d+' by arrangement.</strong> '+a+'. We come out for jobs of half a day or more. Ring '+D.phone+' and we’ll tell you straight.</p>';
    else out.innerHTML='<p><strong>'+d+' is outside our patch.</strong> We cover LS1 to LS20 and LS25 to LS28. You can find a registered electrician near you at <a href="https://www.electricalcompetentperson.co.uk/">electricalcompetentperson.co.uk</a>.</p>';
  }
  box.addEventListener('click',function(e){var t=e.target.closest('.tile');if(t)pick(t.dataset.d)});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var v=form.pc.value.toUpperCase().replace(/[^A-Z0-9]/g,''),m=v.match(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/)||v.match(/^([A-Z]{1,2}\d{1,2})$/);
    if(!m){out.innerHTML='<p class="err">That doesn’t look like a UK postcode. Try the first half, for example LS6.</p>';return}
    pick(m[1]);
  });
}

/* quote form */
function quote(root){
  var f=$('.form',root);if(!f)return;
  var q=new URLSearchParams(window.SITE_QUERY||location.search),j=q.get('job'),s=q.get('size');
  if(j&&f.job.querySelector('option[value="'+j+'"]'))f.job.value=j;
  if(s&&D.sizes[+s])f.details.value='Size of home: '+D.sizes[+s]+'\n';
  function bad(n,msg){
    var w=f[n].closest('.field'),e=$('.err',w);
    w.classList.toggle('bad',!!msg);
    if(msg){if(!e){e=document.createElement('p');e.className='err';e.id='err-'+n;w.appendChild(e)}e.textContent=msg;f[n].setAttribute('aria-invalid','true');f[n].setAttribute('aria-describedby',e.id)}
    else if(e){e.remove();f[n].removeAttribute('aria-invalid');f[n].removeAttribute('aria-describedby')}
    return !msg;
  }
  var rules={
    job:function(v){return v?'':'Choose the job that comes closest.'},
    postcode:function(v){return /^[a-z]{1,2}\d[a-z\d]?\s*(\d[a-z]{2})?$/i.test(v.trim())?'':'Enter your postcode, for example LS6 3HN.'},
    name:function(v){return v.trim()?'':'Tell us your name.'},
    contact:function(v){v=v.trim();return /^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=10?'':'Enter a phone number with at least 10 digits, or an email address.'}
  };
  /* errors clear while typing and only appear when moving to another field, so the button never shifts under a click */
  Object.keys(rules).forEach(function(n){
    f[n].addEventListener('input',function(){if(f[n].getAttribute('aria-invalid')&&!rules[n](f[n].value))bad(n,'')});
    f[n].addEventListener('blur',function(e){var t=e.relatedTarget;if(f[n].value&&t&&/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))bad(n,rules[n](f[n].value))});
  });
  f.addEventListener('submit',function(e){
    var first=null;
    Object.keys(rules).forEach(function(n){if(!bad(n,rules[n](f[n].value))&&!first)first=f[n]});
    if(first){e.preventDefault();first.focus();return}
    if(!D.demo)return;
    e.preventDefault();
    var d=document.createElement('div');d.className='done';d.tabIndex=-1;
    d.innerHTML='<h2>That’s everything we need</h2><p></p><p style="margin-top:.8rem">This is an example website, so nothing was sent. On a live site this message goes straight to the electrician’s inbox and phone.</p>';
    $('p',d).textContent='Thanks, '+f.name.value.trim()+'. We would reply to '+f.contact.value.trim()+' by 6pm on the next working day with a price, or with one or two questions.';
    f.replaceWith(d);d.focus();
  });
}

window.siteInit=function(root){header();lights(root);dock(root);finder(root);areas(root);quote(root)};
if(!window.SITE_PREVIEW)window.siteInit(document);
})();
