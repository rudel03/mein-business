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

/* the arch in the logo is lit when the board is */
function lamp(on){document.documentElement.classList.toggle('lamp-off',!on)}

/* the fuse board: reads the scroll position, never changes it */
var board;
function scene(root){
  if(board){board();board=null}
  var sc=$('.scene',root);if(!sc)return;
  var stage=$('.stage',sc),cv=$('canvas',sc),steps=$$('[data-step]',sc);
  if(!cv||!window.Board||!cv.getContext)return;
  var c=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:68.01rem)');
  var W=0,H=0,dpr=1,anchors=[],T=calm?5:0,light=calm?1:0,lit=calm,sway=calm?0:1,last=0,lastY=scrollY,raf=0,dirty=true,seen=true,fine=1,slow=0,quick=1,rest=0,mark=0,lag=0;
  var home=wide.matches?.58:.5,px=home,py=.5,tx=home,ty=.5,on=true;
  sc.classList.remove('still');sc.classList.toggle('lit',calm);sc.classList.toggle('calm',calm);lamp(calm);
  /* slow phones: draw with fewer pixels while the page moves, sharp again as soon as it rests */
  function size(q){fine=q;cv.width=Math.round(W*dpr*q);cv.height=Math.round(H*dpr*q);dirty=true}
  function still(){if(fine<1){size(1);tick()}}
  function later(){clearTimeout(rest);rest=setTimeout(still,140)}
  function moving(){later();if(quick<fine)size(quick);tick()}
  function measure(){
    var r=stage.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,window.devicePixelRatio||1);
    if(W*H*dpr*dpr>4.2e6)dpr=Math.sqrt(4.2e6/(W*H));
    size(1);
    var head=$('.top').offsetHeight,vh=innerHeight,top=wide.matches?head:head+H,focus=top+(vh-top-(wide.matches?0:60))/2,y=scrollY;
    anchors=[wide.matches?0:Math.max(0,cv.offsetParent.offsetTop+sc.getBoundingClientRect().top+y-head)];
    steps.forEach(function(s){ /* centre of the step, or its heading if the text is taller than the free space */
      var q=s.getBoundingClientRect(),h=s.firstElementChild.getBoundingClientRect();
      anchors.push(Math.min(q.top+y+q.height/2-focus,h.top+y-top-20))});
    dirty=true;tick();
  }
  function position(){
    if(calm)return 5;
    var y=scrollY,i=0;if(y<=anchors[0])return 0;
    while(i<anchors.length-1&&y>=anchors[i+1])i++;
    if(i>=anchors.length-1)return 5;
    var f=(y-anchors[i])/(anchors[i+1]-anchors[i]);
    return i+Math.max(0,Math.min(1,(f-.08)/.76));
  }
  function frame(now){
    raf=0;if(!on)return;
    var gap=now-mark,dt=Math.min(50,now-(last||now));mark=last=now;
    var t=position(),d=Math.abs(scrollY-lastY);lastY=scrollY;
    if(t!==T){T=t;dirty=true}
    if(d&&gap<300){slow=slow*.7+gap*.3;if(slow>26&&quick>.5){quick=quick>.7?.7:.5;slow=0;size(quick);later()}}
    if(sway&&gap>42&&gap<300&&++lag>6)sway=0;
    if(!calm)sway=Math.min(1,sway*Math.pow(.9985,dt)+(T<1&&lag<7?d*.0035:0));
    if(sway<.012)sway=0;
    var want=T>=4.9;
    if(want!==lit){lit=want;sc.classList.toggle('lit',lit);lamp(lit)}
    var goal=lit?1:0;if(light!==goal){light+=(goal-light)*Math.min(1,dt/130);if(Math.abs(goal-light)<.01)light=goal;dirty=true}
    if(Math.abs(tx-px)+Math.abs(ty-py)>.002){px+=(tx-px)*Math.min(1,dt/120);py+=(ty-py)*Math.min(1,dt/120);dirty=true}
    sc.classList.toggle('moved',T>.02);
    if(seen&&(dirty||(sway&&T<1))){
      dirty=false;
      Board.paint(c,cv.width,cv.height,T,{quick:fine<1,light:light,time:now/1000,sway:sway*sway,brand:D.name,phone:D.phone,pad:wide.matches?.17:0,tx:cv.width*px,ty:cv.height*py});
      if(wide.matches){c.setTransform(1,0,0,1,0,0);var g=c.createLinearGradient(0,0,cv.width*.24,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.35,'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,0)');c.globalCompositeOperation='destination-out';c.fillStyle=g;c.fillRect(0,0,cv.width*.24,cv.height);c.globalCompositeOperation='source-over'}
      stage.dataset.t=T.toFixed(2);stage.dataset.sharp=fine===1;
      if(!sc.classList.contains('ready'))setTimeout(function(){sc.classList.add('ready')},60);
    }
    if(seen&&((sway&&T<1)||light!==goal||Math.abs(tx-px)+Math.abs(ty-py)>.002))tick();else last=0;
  }
  function tick(){if(!raf)raf=requestAnimationFrame(frame)}
  function move(e){if(e.pointerType!=='mouse'||lit)return;var r=stage.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;tick()}
  function leave(){tx=home;ty=.5;tick()}
  addEventListener('scroll',moving,{passive:true});addEventListener('resize',measure);
  stage.addEventListener('pointermove',move);stage.addEventListener('pointerleave',leave);
  var eyes=window.IntersectionObserver?new IntersectionObserver(function(x){seen=x[0].isIntersecting;if(seen){dirty=true;tick()}}):null;if(eyes)eyes.observe(stage);
  var ro=window.ResizeObserver?new ResizeObserver(measure):null;if(ro)ro.observe($('.scene-text',sc));
  measure();if(document.fonts&&document.fonts.load)document.fonts.load('600 20px "National Park"').then(function(){dirty=true;measure()});
  board=function(){on=false;lamp(true);clearTimeout(rest);removeEventListener('scroll',moving);removeEventListener('resize',measure);if(eyes)eyes.disconnect();if(ro)ro.disconnect()};
}

/* the ten-minute check on /our-standard/ */
function sheet(root){
  var f=$('.sheet',root);if(!f)return;var out=$('.sheet-out',root),all=$$('input',f);
  f.addEventListener('change',function(){var n=all.filter(function(x){return x.checked}).length;
    out.textContent=n===0?'Nothing ticked yet.':n===all.length?'All '+n+' look fine. Nothing to ring us about. Do the T button again in six months.':n+' of '+all.length+' look fine. Take a photo of any that don’t.'});
}

/* the bottom bar waits until the hero buttons have scrolled away */
var eye;
function dock(root){
  var d=$('.dock'),h=$('.hero .btns',root);if(eye)eye.disconnect();
  if(!d)return;d.classList.toggle('away',!!h);
  if(h&&window.IntersectionObserver){eye=new IntersectionObserver(function(x){d.classList.toggle('away',x[0].isIntersecting||x[0].boundingClientRect.top>0)});eye.observe(h.closest('.hero'))}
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
  function pass(n){
    var w=f[n].closest('.field'),k=$('.ok',w),good=f[n].value.trim()&&!rules[n](f[n].value);
    if(good&&!k){k=document.createElement('span');k.className='ok';k.setAttribute('aria-hidden','true');k.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5l4.5 4.5L17 5"/></svg>';w.appendChild(k)}
    else if(!good&&k)k.remove();
  }
  var rules={
    job:function(v){return v?'':'Choose the job that comes closest.'},
    postcode:function(v){return /^[a-z]{1,2}\d[a-z\d]?\s*(\d[a-z]{2})?$/i.test(v.trim())?'':'Enter your postcode, for example LS6 3HN.'},
    name:function(v){return v.trim()?'':'Tell us your name.'},
    contact:function(v){v=v.trim();return /^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=10?'':'Enter a phone number with at least 10 digits, or an email address.'}
  };
  /* errors clear while typing and only appear when moving to another field, so the button never shifts under a click */
  Object.keys(rules).forEach(function(n){
    f[n].addEventListener('input',function(){pass(n);if(f[n].getAttribute('aria-invalid')&&!rules[n](f[n].value))bad(n,'')});
    f[n].addEventListener('change',function(){pass(n)});pass(n);
    f[n].addEventListener('blur',function(e){var t=e.relatedTarget;if(f[n].value&&t&&/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))bad(n,rules[n](f[n].value))});
  });
  f.addEventListener('submit',function(e){
    var first=null;
    Object.keys(rules).forEach(function(n){if(!bad(n,rules[n](f[n].value))&&!first)first=f[n]});
    if(first){e.preventDefault();first.focus();return}
    if(!D.demo)return;
    e.preventDefault();
    var d=document.createElement('div'),job=f.job.options[f.job.selectedIndex].text,n=f.photos.files.length;d.className='done plate';d.tabIndex=-1;
    d.innerHTML='<h2>That’s everything we need</h2><p class="hi"></p><dl><div><dt>Job</dt><dd></dd></div><div><dt>Postcode</dt><dd></dd></div><div><dt>Photos</dt><dd></dd></div><div><dt>Reply to</dt><dd></dd></div><div><dt>By</dt><dd>6pm on the next working day</dd></div></dl><p><strong>This is an example website, so nothing was sent.</strong> On a live site this goes straight to the electrician’s inbox and phone.</p>';
    $('.hi',d).textContent='Thanks, '+f.name.value.trim()+'. You would get a price in writing, or one or two questions.';
    $$('dd',d).slice(0,4).forEach(function(x,i){x.textContent=[job,f.postcode.value.trim().toUpperCase(),n?n+' attached':'None. We may ask for one',f.contact.value.trim()][i]});
    f.replaceWith(d);d.focus();
  });
}

window.siteInit=function(root){header();scene(root);sheet(root);dock(root);finder(root);areas(root);quote(root)};
if(!window.SITE_PREVIEW)window.siteInit(document);
})();
