(function(){
  history.scrollRestoration='manual';scrollTo(0,0);
  var $=function(s){return document.querySelector(s)},html=document.documentElement;
  var sounds={menu:new Audio('audio/menu-bubble-pop.mp3'),project:new Audio('audio/project-view-kick.mp3'),load:new Audio('audio/intro-hip-hop.mp3')};
  sounds.menu.preload=sounds.project.preload=sounds.load.preload='auto';sounds.menu.volume=.5;sounds.project.volume=.55;sounds.load.volume=.35;
  function playSound(sound){sound.pause();sound.currentTime=0;try{var p=sound.play();return p?p.then(function(){return true}).catch(function(){return false}):Promise.resolve(true)}catch(e){return Promise.resolve(false)}}
  playSound(sounds.load);
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ok=window.gsap&&window.ScrollTrigger&&window.Lenis;
  if(!ok)html.classList.remove('ld');
  var lenis=null;if(ok){gsap.registerPlugin(ScrollTrigger);ScrollTrigger.clearScrollMemory('manual')}
  addEventListener('pagehide',function(){scrollTo(0,0)});addEventListener('pageshow',function(e){if(e.persisted)scrollTo(0,0)});

  /* build the project slides and dots from js/projects.js */
  (function(){var P=window.PROJECTS||[],tr=$('.px-tr'),dg=$('.px-dots'),ct=$('.px-h small'),A=[20,30,16,24,18,26],B=[3,5,22,4,6,35];
    if(ct)ct.textContent='('+('0'+P.length).slice(-2)+')';
    P.forEach(function(d,i){
      dg.insertAdjacentHTML('beforeend','<button type="button" data-i="'+i+'" aria-label="'+d.t+'"></button>');
      tr.insertAdjacentHTML('beforeend','<a class="px-s" href="#projects" data-i="'+i+'" style="--k:'+i+'" aria-label="Open '+d.t+'"><div class="px-img q'+(i%6+1)+'"><svg class="wv px-w" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true" data-n="14" data-a="'+A[i%6]+'" data-p="0.'+B[i%6]+'"></svg><img src="images/'+d.slug+'/cover.webp" alt="" loading="'+(i===0?'eager':'lazy')+'" decoding="async"'+(i===0?' fetchpriority="high"':'')+' onerror="this.remove()"></div><h3 class="px-t">'+d.tl.replace(/\|/g,'<br>')+'</h3><span class="px-g">'+d.cat+'</span></a>')})})();

  /* line panels + project preview */
  document.querySelectorAll('.wv').forEach(function(sv){
    var n=+sv.dataset.n||14,a=+sv.dataset.a||20,ph=+sv.dataset.p||.4,o='',i,x,d;
    for(i=0;i<n;i++){var y=(i+.5)*500/n;d='';for(x=-400;x<=800;x+=25)d+=(x===-400?'M':' L')+x+' '+(y+a*Math.sin(x/400*6.2832+i*ph)).toFixed(1);o+='<path d="'+d+'"'+(i%6===0?' class="rl"':'')+'/>'}
    sv.innerHTML='<g class="out"><g class="in">'+o+'</g></g>';
  });

  /* menu: the three bubbles pop in a spray of droplets, a single bubble swells in with a cross inside; closing pops that one and re-inflates the trio */
  var bt=null;
  function burst(x,y,k,spread){
    var box=$('.burst'),i,n=8,ring=document.createElement('i');
    ring.className='rg';ring.style.left=x+'px';ring.style.top=y+'px';box.appendChild(ring);
    gsap.fromTo(ring,{scale:.25*k,opacity:1},{scale:1.7*k,opacity:0,duration:.5,ease:'power2.out',onComplete:function(){ring.remove()}});
    for(i=0;i<n;i++){
      var d=document.createElement('i'),an=i/n*6.2832+Math.random()*.5,r=(spread||24)*(.75+Math.random()*.5);
      d.className='sp';d.style.left=x+'px';d.style.top=y+'px';box.appendChild(d);
      gsap.fromTo(d,{x:0,y:0,scale:1.1,opacity:1},{x:Math.cos(an)*r,y:Math.sin(an)*r,scale:0,opacity:0,duration:.55+Math.random()*.2,ease:'power3.out',onComplete:function(){this.targets()[0].remove()}});
    }
  }
  function bubble(o){
    if(!ok)return;
    var bs=mb.querySelectorAll('.b'),xb=mb.querySelector('.xb'),pos=[[-9,4],[0,-3],[13,5]];
    if(bt)bt.kill();
    bt=gsap.timeline();
    if(o){
      bs.forEach(function(b,i){var t=i*.07;
        bt.to(b,{scale:1.55,duration:.11,ease:'power2.out'},t)
          .to(b,{scale:0,opacity:0,duration:.05,ease:'none'},t+.11)
          .add(function(){burst(pos[i][0],pos[i][1],i===1?1:.75,i===1?26:18)},t+.11);
      });
      bt.fromTo(xb,{scale:0,rotate:-140},{scale:1,rotate:0,duration:1,ease:'elastic.out(1,.45)'},.3)
        .fromTo(mb,{scale:1},{scale:.86,duration:.1,ease:'power2.out'},.02)
        .to(mb,{scale:1,duration:.9,ease:'elastic.out(1.1,.4)'},.12);
    }else{
      bt.to(xb,{scale:1.5,duration:.12,ease:'power2.out'},0)
        .to(xb,{scale:0,duration:.05,ease:'none'},.12)
        .add(function(){burst(0,0,1.15,30)},.12)
        .fromTo(mb,{scale:1},{scale:.86,duration:.1,ease:'power2.out'},0)
        .to(mb,{scale:1,duration:.9,ease:'elastic.out(1.1,.4)'},.1);
      bs.forEach(function(b,i){bt.fromTo(b,{scale:0,opacity:1},{scale:1,opacity:1,duration:.9,ease:'elastic.out(1,.4)'},.3+i*.09)});
    }
    if(reduce)bt.timeScale(60);
  }

  /* menu */
  var menu=$('#menu'),mb=$('#mb'),open=false,rm=reduce?0:1;
  function toggle(o){
    playSound(sounds.menu);
    open=o;html.classList.toggle('mo',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');
    menu.inert=!o;menu.setAttribute('aria-hidden',!o);if(lenis)o?lenis.stop():lenis.start();bubble(o);
    if(!ok){menu.style.clipPath=o?'none':'';return}
    var b=mb.getBoundingClientRect(),oo=(b.left+b.width/2)+'px '+(b.top+b.height/2)+'px',RR=Math.ceil(Math.hypot(innerWidth,innerHeight))+'px';
    gsap.fromTo(menu,{clipPath:'circle('+(o?'0px':RR)+' at '+oo+')'},{clipPath:'circle('+(o?RR:'0px')+' at '+oo+')',duration:(o?1.1:.8)*rm,ease:o?'expo.out':'expo.inOut'});
    if(o){gsap.fromTo('.ml',{yPercent:110},{yPercent:0,duration:1.1*rm,stagger:.07,ease:'expo.out',delay:.15*rm});setTimeout(function(){var f=menu.querySelector('a');f&&f.focus()},250)}
  }
  mb.addEventListener('click',function(){toggle(!open)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&open){toggle(false);mb.focus()}});
  document.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(e){
    var h=a.getAttribute('href'),t=$(h);if(!t)return;e.preventDefault();
    if(open)toggle(false);
    setTimeout(function(){if(lenis&&h==='#about'&&pinST)lenis.scrollTo(pinST.start+(pinST.end-pinST.start)*.97,{duration:1.8});else lenis?lenis.scrollTo(t,{duration:1.4}):t.scrollIntoView()},open?350:0);
  })});

  /* text splitting */
  var big=$('[data-words]');
  big.innerHTML=big.textContent.split(' ').map(function(w){var r=/^\*(.+?)\*(.*)$/.exec(w);return r?'<span class="w r">'+r[1]+'</span>'+r[2]:'<span class="w">'+w+'</span>'}).join(' ');
  function split(l){var t=l.textContent;l.textContent='';t.split('').forEach(function(ch){var s=document.createElement('span');s.className='ch';s.innerHTML=ch===' '?'&nbsp;':ch;l.appendChild(s)})}
  document.querySelectorAll('.nm .line,[data-split]').forEach(split);

  /* hero background: gray lines strain toward something out of reach; the red lines refuse to bend */
  var scene=$('#scene'),cv=$('#cv'),c=cv.getContext('2d'),inside=$('#about'),W,H,D,S=1,G={},col={},m={x:0,y:0,tx:0,ty:0,last:-9},state={t:0,press:0,intro:1,disc:1},rev={r:0,p:0};
  function applyReveal(){
    if(html.classList.contains('flat')){inside.style.clipPath='none';return}
    if(!G.oy)return;
    inside.style.clipPath='circle('+rev.r.toFixed(1)+'px at '+G.ox+'px '+G.oy+'px)';
  }
  function size(){
    D=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0);
    var s=getComputedStyle(html);col.a=s.getPropertyValue('--accent').trim();col.i=s.getPropertyValue('--ink').trim();
    G.ox=W*.5;G.oy=H*.5;G.rmax=Math.ceil(Math.hypot(W,H));applyReveal();draw();
  }
  function draw(){
    var gap=W<720?15:13,step=20,n=Math.ceil(H/gap),ox=G.ox,oy=G.oy,i,x,ps;
    c.clearRect(0,0,W,H);m.x+=(m.tx-m.x)*.08;m.y+=(m.ty-m.y)*.08;
    var amp=(4+14*state.press)*state.intro,on=state.t-m.last<3,ax=on?m.x:W*.5,ay=on?m.y:G.oy,sx=W*.22,sy=H*.3;
    for(ps=0;ps<2;ps++){
      c.beginPath();
      for(i=0;i<n;i++){
        if((i%8===0)!==(ps===1))continue;
        var by=i*gap+gap/2;
        for(x=-step;x<=W+step;x+=step){
          var y=by;
          if(!ps){y+=Math.sin(x*.004-state.t*.7+i*.12)*amp;var wx=(x-ax)/sx,wy=(by-ay)/sy;y+=(ay-by)*.5*Math.exp(-wx*wx/2-wy*wy/2)*state.intro}
          x<0?c.moveTo(x,y):c.lineTo(x,y);
        }
      }
      c.globalAlpha=ps?1:.2;c.strokeStyle=ps?col.a:col.i;c.lineWidth=ps?1.3:1;c.stroke();
    }
    c.globalAlpha=1;
  }
  addEventListener('resize',size);size();document.fonts&&document.fonts.ready.then(size);
  if(reduce||!ok){html.classList.add('flat');html.classList.remove('ld');size();var g0=new URLSearchParams(location.search).get('go');if(g0&&$('#'+g0))setTimeout(function(){$('#'+g0).scrollIntoView()},60);return}

  /* one clock */
  lenis=new Lenis({lerp:.12});lenis.stop();
  lenis.on('scroll',ScrollTrigger.update);
  var pinEnd=1e9,pinST=null,bands=[];
  scene.addEventListener('pointermove',function(e){var b=scene.getBoundingClientRect();m.tx=e.clientX-b.left;m.ty=e.clientY-b.top;if(m.last<0){m.x=m.tx;m.y=m.ty}m.last=state.t});
  scene.addEventListener('pointerleave',function(){m.last=-9});
  gsap.ticker.add(function(t){
    lenis.raf(t*1000);

    var v=Math.min(Math.abs(lenis.velocity||0)*.25,6);
    state.t=t;if(rev.r<G.rmax*.985&&lenis.scroll<pinEnd+innerHeight)draw();
  });
  gsap.ticker.lagSmoothing(0);

  /* nav hides on scroll down */
  var nav=$('nav'),hid=false;
  lenis.on('scroll',function(s){var h=s.direction===1&&s.scroll>300&&!open;if(h!==hid){hid=h;gsap.to(nav,{yPercent:h?-120:0,duration:.6,ease:'expo.out'})}});

  /* loader: a glossy red ball bounces along a springy line that ripples under it; the line fills red behind the ball as the page really loads.
     When ready the ball hops, slams down, and pops: the page opens through the hole it leaves */
  var LD=$('#loader'),lc=$('#lc'),lx=lc.getContext('2d'),lv={p:0},ns=document.querySelectorAll('#loader .n'),capT=$('#loader .ct'),capB=$('#loader .cap b'),ring=$('#loader .lring');
  var msgs=['Waking up the pixels','Teaching lines to wiggle','Untangling the hands','Almost there. Probably.'],mi=-1;
  var LW,LH,LD_,cyL,rB,N,dxL,uu,vv,Lb={bx:0,by:0,sq:0,sc:1,fin:0,mr:0,hm:120,T:.74,last:-1,ph:0},lcol={};
  function lsize(){
    LD_=Math.min(devicePixelRatio||1,2);LW=innerWidth;LH=innerHeight;lc.width=LW*LD_;lc.height=LH*LD_;lx.setTransform(LD_,0,0,LD_,0,0);
    var st=getComputedStyle(html);lcol.a=st.getPropertyValue('--accent').trim();lcol.i=st.getPropertyValue('--ink').trim();
    cyL=Math.round(LH*.5);rB=Math.max(13,Math.min(LW,LH)*.028);Lb.hm=Math.max(80,Math.min(LH*.2,200));
    var nn=Math.ceil(LW/7)+1;if(nn!==N){N=nn;uu=new Float32Array(N);vv=new Float32Array(N)}dxL=LW/(N-1);
  }
  lsize();addEventListener('resize',lsize);
  function kick(x,P){var c=Math.round(x/dxL),j;for(j=-7;j<=7;j++){var k=c+j;if(k>0&&k<N-1)vv[k]+=P*Math.exp(-j*j/9)}}
  function lpaint(){var v=Math.round(lv.p);ns.forEach(function(n){n.textContent=v});var k=Math.min(3,Math.floor(lv.p/26));if(k!==mi){mi=k;capT.textContent=msgs[k];capB.textContent='0'+(k+1)}}
  function lrender(t){
    var i,k,sub;
    /* ball motion while loading */
    if(!Lb.fin){
      var p=lv.p/100;Lb.bx=LW*(.1+.4*p);
      var ph=(t%Lb.T)/Lb.T,h=Lb.hm*4*ph*(1-ph),vy=4*Lb.hm*(1-2*ph)/Lb.T;
      if(Lb.last>ph){kick(Lb.bx,3.2)}Lb.last=ph;
      var near=Math.max(0,1-h/(rB*1.6)),ic=Math.max(0,Math.min(N-1,Math.round(Lb.bx/dxL)));
      Lb.by=cyL-rB-h+(uu[ic])*near;
      Lb.sq=near>0?Math.min(.38,near*.38):Math.max(-.28,-Math.abs(vy)/(Lb.hm*5.5));
    }
    /* string physics */
    for(sub=0;sub<2;sub++){
      for(i=1;i<N-1;i++)vv[i]+=.3*(uu[i-1]+uu[i+1]-2*uu[i]);
      for(i=1;i<N-1;i++){vv[i]*=.988;uu[i]+=vv[i]}
    }
    lx.clearRect(0,0,LW,LH);
    var gap=Math.max(9,LH*.016),bx=Lb.bx;
    for(k=-4;k<=4;k++){
      var main=k===0,fall=1-Math.abs(k)*.2;
      lx.beginPath();
      for(i=0;i<N;i++){var xx=i*dxL,yy=cyL+k*gap+uu[i]*fall;i?lx.lineTo(xx,yy):lx.moveTo(xx,yy)}
      lx.globalAlpha=main?.3:.13;lx.strokeStyle=lcol.i;lx.lineWidth=1;lx.stroke();
    }
    lx.beginPath();
    for(i=0;i<N&&i*dxL<=bx;i++){var x2=i*dxL,y2=cyL+uu[i];i?lx.lineTo(x2,y2):lx.moveTo(x2,y2)}
    lx.lineTo(bx,cyL+uu[Math.max(0,Math.min(N-1,Math.round(bx/dxL)))]);
    lx.globalAlpha=1;lx.strokeStyle=lcol.a;lx.lineWidth=2.4;lx.lineCap='round';lx.stroke();
    /* ball */
    if(Lb.sc>.002){
      var sy=1-Lb.sq,sx=1+Lb.sq*.75,R=rB*Lb.sc;
      lx.save();lx.translate(bx,Lb.by+(1-sy)*R*.5*(Lb.sq>0?1:0));lx.scale(sx,sy);
      lx.beginPath();lx.arc(0,0,R,0,6.2832);lx.fillStyle=lcol.a;lx.fill();
      lx.beginPath();lx.ellipse(-R*.34,-R*.4,R*.3,R*.17,-.65,0,6.2832);lx.fillStyle='rgba(255,255,255,.6)';lx.fill();
      lx.restore();
    }
  }
  gsap.ticker.add(lrender);
  gsap.set('.nm .ch',{yPercent:112});state.intro=0;gsap.set('nav,.mb',{opacity:0});
  gsap.set('.ha',{transformOrigin:'23.9% 100%'});gsap.set('.hb',{transformOrigin:'56.8% 0%'});
  function idle(){
    gsap.to('.hai',{x:-10,y:8,duration:3,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to('.hbi',{x:10,y:-8,duration:3.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
    var ia=$('.ha img'),ib=$('.hb img'),o={duration:.9,ease:'power3'},ax=gsap.quickTo(ia,'x',o),ay=gsap.quickTo(ia,'y',o),bx=gsap.quickTo(ib,'x',o),by=gsap.quickTo(ib,'y',o);
    scene.addEventListener('pointermove',function(e){var b=scene.getBoundingClientRect(),dx=(e.clientX-b.left)/b.width-.5,dy=(e.clientY-b.top)/b.height-.5;ax(dx*50);ay(dy*50);bx(dx*50);by(dy*50)});
    scene.addEventListener('pointerleave',function(){ax(0);ay(0);bx(0);by(0)});
  }
  function holePaint(){
    var r=Lb.mr;LD.style.setProperty('--mr',r+'px');ring.style.width=ring.style.height=(2*r)+'px';ring.style.marginLeft=ring.style.marginTop=(-r)+'px';
  }
  function openPage(){
    Lb.fin=1;var hop=cyL-rB-Lb.hm*1.9,rmax=Math.ceil(Math.hypot(LW,LH))+40,fx=LW*.5;
    LD.style.setProperty('--mx',fx+'px');LD.style.setProperty('--my',cyL+'px');
    gsap.timeline({onComplete:function(){
      html.classList.remove('ld');lenis.scrollTo(0,{immediate:true,force:true});lenis.start();size();
      gsap.set('.nm .line',{overflow:'visible'});idle();ScrollTrigger.refresh();
      var go=new URLSearchParams(location.search).get('go');if(go&&$('#'+go))setTimeout(function(){lenis.scrollTo($('#'+go),{duration:1.8})},350);
    }})
    .to(lv,{p:100,duration:.4,ease:'power2.out',onUpdate:lpaint},0)
    .to(Lb,{bx:fx,duration:.62,ease:'power2.inOut'},0)
    .to(Lb,{by:hop,sq:-.3,duration:.5,ease:'power2.out'},0)
    .to(Lb,{by:cyL-rB,duration:.36,ease:'power2.in'},.5)
    .to(Lb,{sq:.5,duration:.08,ease:'power1.out'},.82)
    .add(function(){kick(fx,9);Lb.mr=rB*.9;LD.classList.add('op');holePaint()},.86)
    .to(Lb,{sc:0,duration:.22,ease:'power2.in'},.86)
    .to(Lb,{mr:rmax,duration:1.15,ease:'power3.in',onUpdate:holePaint},.9)
    .add(function(){gsap.to(state,{intro:1,duration:2.4,ease:'expo.out'})},1.3)
    .to('.nm .ch',{yPercent:0,duration:1.5,stagger:.045,ease:'expo.out'},1.4)
    .add(function(){gsap.ticker.remove(lrender)},2.2)
    .to('nav,.mb',{opacity:1,duration:1},1.9);
  }
  var aDone=new Promise(function(r){gsap.to(lv,{p:88,duration:2.2,ease:'power1.out',onUpdate:lpaint,onComplete:r})});
  var pageReady=new Promise(function(r){var f=function(){(document.fonts?document.fonts.ready:Promise.resolve()).then(r)};document.readyState==='complete'?f():addEventListener('load',f)});
  var cap=new Promise(function(r){setTimeout(r,5000)});
  Promise.all([aDone,Promise.race([pageReady,cap])]).then(openPage);

  /* header ring + magnetic button */
  var pg=$('.pg');
  ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){pg.style.strokeDashoffset=163.36*(1-s.progress)}});
  if(matchMedia('(hover:hover)').matches){
    var mx=gsap.quickTo(mb,'x',{duration:.6,ease:'power3'}),my=gsap.quickTo(mb,'y',{duration:.6,ease:'power3'});
    addEventListener('pointermove',function(e){
      var b=mb.getBoundingClientRect(),cx=b.left+b.width/2-gsap.getProperty(mb,'x'),cy=b.top+b.height/2-gsap.getProperty(mb,'y'),dx=e.clientX-cx,dy=e.clientY-cy,n=Math.hypot(dx,dy)<110;
      mx(n?dx*.35:0);my(n?dy*.35:0);
    });
  }

  /* scroll effects */
  /* scrolling goes inside the disc: it swells until it is the whole screen, and About lives inside it */
  /* the name steps aside, two hands reach in and hesitate, and About opens from the gap between them */
  function HG(){var A=$('.ha'),B=$('.hb'),cx=scene.clientWidth/2,cy=scene.clientHeight*.5,g=Math.max(9,innerHeight*.022);
    return{ax:cx-(A.offsetLeft+A.offsetWidth*.239),ay:cy-g-(A.offsetTop+A.offsetHeight),bx:cx-(B.offsetLeft+B.offsetWidth*.568)-Math.min(110,innerWidth*.07),by:cy+g-B.offsetTop,
      ay0:-(A.offsetTop+A.offsetHeight)-24,by0:B.offsetHeight+24}}
  function hes(p){var a=.78,q;if(p<a){q=p/a;return .9*(1-Math.pow(1-q,3))}q=(p-a)/(1-a);return .9+.1*q*q*(3-2*q)}
  var T=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:scene,start:'top top',end:'+=475%',pin:true,scrub:true,invalidateOnRefresh:true,onRefresh:function(s){pinEnd=s.end}}});
  pinST=T.scrollTrigger;
  T.to('.nm .line:first-child',{xPercent:-140,opacity:0,duration:.9,ease:'power2.in'},0)
   .to('.nm .line:last-child',{xPercent:140,opacity:0,duration:.9,ease:'power2.in'},0)
   .set('.nm',{visibility:'hidden'},.95)
   .fromTo('.ha',{x:function(){return HG().ax},y:function(){return HG().ay0}},{x:function(){return HG().ax},y:function(){return HG().ay},duration:2.1,ease:hes},.5)
   .fromTo('.hb',{x:function(){return HG().bx},y:function(){return HG().by0}},{x:function(){return HG().bx},y:function(){return HG().by},duration:2.1,ease:hes},.5)
   .fromTo('.ha,.hb',{opacity:0},{opacity:1,duration:.5,ease:'power1.out'},.5)
   .fromTo(rev,{r:0},{r:function(){return G.rmax},duration:1,ease:'power2.out',immediateRender:false,onUpdate:function(){state.press=Math.min(1,rev.r/G.rmax);applyReveal()}},3)
   .to('.ha,.hb',{scale:2.8,duration:1,ease:'power3.in'},3)
   .set('.tx',{visibility:'hidden'},4)
   .fromTo('.fm',{x:'-9vw'},{x:0,duration:1.2,ease:hes},3.6)
   .to('.fg',{opacity:1,duration:.4},3.6)
   .fromTo('.hi',{y:50},{y:0,opacity:1,duration:.5},3.8)
   .fromTo('.who',{y:30},{y:0,opacity:1,duration:.5},4.5)
   .to('.hi,.who',{y:-40,opacity:0,duration:.5},5.2)
   .to('.abp',{opacity:1,duration:.1},5.6)
   .fromTo('.w',{y:'.4em'},{y:0,opacity:1,stagger:1.7/Math.max(1,document.querySelectorAll('.w').length),duration:.35,ease:'power2.out'},5.7)
   .to({},{duration:.5},7.7);
  gsap.utils.toArray('.band').forEach(function(b){
    gsap.from(b.querySelector('.ln'),{scaleX:0,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:b,start:'top 85%'}});
    gsap.from(b.querySelector('h3'),{y:30,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:b,start:'top 85%'}});
  });
  /* life */
  [].forEach(function(id){var h=$(id);h.setAttribute('aria-label',h.textContent);split(h);gsap.from(h.querySelectorAll('.ch'),{yPercent:115,rotate:5,stagger:.04,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%'}})});
  /* skills + projects: same grammar as the opening. Things arrive from opposite sides, slow down and hesitate just short of each other, then a disc opens between them. Strained lines settle. */
  var C0='circle(0% at 50% 50%)',C1='circle(75% at 50% 50%)',mm=gsap.matchMedia();
  var SK=[{"n": "UX design", "d": "Research to prototype, with the evidence kept in view.", "k": ["User research", "Wireframes", "Prototyping", "Design systems", "Interaction and motion", "Usability testing", "Figma"], "t": "UX ", "w": "design", "c": "#ff2a20"}, {"n": "MERN stack", "d": "Full-stack products, from the schema to the last pixel.", "k": ["MongoDB", "Express", "React", "Node.js", "Next.js", "TypeScript", "REST and GraphQL"], "t": "MERN ", "w": "stack", "c": "#3ddc97"}, {"n": "AI and ML", "d": "Models that are measured, shipped and watched.", "k": ["Python", "PyTorch", "scikit-learn", "NLP", "Computer vision", "Model evaluation", "Deployment"], "t": "AI and ", "w": "ML", "c": "#ffc933"},{"n": "Frontend development", "d": "Interfaces that load fast, work for everyone and feel alive.", "k": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "GSAP and motion", "Responsive layouts", "Accessibility", "Web performance", "Figma to code"], "t": "Frontend ", "w": "development", "c": "#4cc9ff"}],ski=0,skST=null,skEl=$('#skills'),wc=new Float32Array(48),wt=0;
  function setTab(i){
    if(i===ski&&arguments[1]!==1)return;ski=i;var d=SK[i];
    document.querySelectorAll('.ti.face').forEach(function(t,j){t.classList.toggle('on',j===i);t.setAttribute('aria-pressed',j===i?'true':'false');t.style.setProperty('--c',SK[j].c)});
    var m=$('.sk-m'),title=$('.sk-t'),desc=$('.sk-d'),chips=$('.chips');m.style.setProperty('--c',d.c);title.innerHTML=d.t+'<em>'+d.w+'</em>';desc.textContent=d.d;
    gsap.killTweensOf([title,desc]);gsap.set([title,desc],{y:0,opacity:1});
    chips.innerHTML=d.k.map(function(k){return'<span>'+k+'</span>'}).join('');
    gsap.fromTo([title,desc],{y:16,opacity:0},{y:0,opacity:1,stagger:.06,duration:.7,ease:'expo.out',overwrite:true});
    gsap.fromTo(chips.children,{y:14,opacity:0},{y:0,opacity:1,stagger:.04,duration:.7,ease:'expo.out',overwrite:true});
  }
  document.querySelectorAll('.ti.face').forEach(function(t){t.addEventListener('click',function(){setTab(+t.dataset.i)})});
  function stepSkill(n){setTab((ski+n+SK.length)%SK.length)}
  document.querySelectorAll('.sk-stick,.sk-right-stick').forEach(function(stick){
    var cap=stick.querySelector('.stick-cap'),sector=null;
    function move(e){var r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),max=r.width*.27,len=Math.hypot(dx,dy);if(len>max){dx=dx/len*max;dy=dy/len*max}cap.style.transform='translate('+dx+'px,'+dy+'px)';
      var nextSector=Math.hypot(dx,dy)<max*.24?null:(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
      if(nextSector&&nextSector!==sector){stepSkill((nextSector==='right'||nextSector==='down')?1:-1);sector=nextSector}else if(!nextSector)sector=null;
    }
    stick.addEventListener('pointerdown',function(e){e.preventDefault();stick.setPointerCapture(e.pointerId);sector=null;move(e)});
    stick.addEventListener('pointermove',function(e){if(stick.hasPointerCapture(e.pointerId))move(e)});
    function release(){cap.style.transform='translate(0,0)';sector=null}
    stick.addEventListener('pointerup',release);stick.addEventListener('pointercancel',release);
  });
  document.querySelectorAll('.dp').forEach(function(b){b.addEventListener('click',function(){stepSkill(+b.dataset.step)})});
  skEl.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();stepSkill(1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();stepSkill(-1)}});
  function wave(k,x,t){return k===0?Math.round((.45+.4*Math.exp(-Math.pow((x-.5-.15*Math.sin(t*.6))*3,2)))*7)/7
    :k===1?.5+.25*Math.sin(x*9+t*1.2)+.1*Math.sin(x*21-t*1.7)
    :k===3?.5+.28*Math.sin(x*5+t*.8)*Math.cos(x*12-t*.6)+.08*Math.sin(x*26+t*1.5)
    :.45+.3*Math.abs(Math.sin(x*7+t*.9))*Math.sin(x*3-t*.5)+.1*Math.sin(x*31+t*2)}
  gsap.ticker.add(function(){
    var r=skEl.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;wt+=.016;
    var p=document.querySelectorAll('.sk-w path'),d1='',d2='',i,y;
    for(i=0;i<48;i++){wc[i]+=(wave(ski,i/47,wt)-wc[i])*.1;y=112-wc[i]*100;d1+=(i?'L':'M')+(i/47*400).toFixed(1)+' '+y.toFixed(1);d2+=(i?'L':'M')+(i/47*400).toFixed(1)+' '+(y+7).toFixed(1)}
    p[1].setAttribute('d',d1);p[0].setAttribute('d',d2);
  });
  /* the panels arrive from opposite sides, slow and hesitate, a disc opens between them; then scrolling does the clicking */
  function skills(pin){
    var L=$('.sk-l'),M=$('.sk-m'),R=$('.sk-r');
    if(!pin){gsap.from('#sh,.sk',{y:40,opacity:0,stagger:.1,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.sk',start:'top 85%'}});return}
    var k=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#skills',start:'top top',end:'+=260%',pin:true,scrub:true,invalidateOnRefresh:true}});
    skST=k.scrollTrigger;
    k.fromTo('#sh',{y:50,opacity:0},{y:0,opacity:1,duration:.8},0)
     .fromTo('.sk',{opacity:0},{opacity:1,duration:.3},.3)
     .fromTo(L,{xPercent:-110},{xPercent:0,duration:2.4,ease:hes},.3)
     .fromTo(R,{xPercent:110},{xPercent:0,duration:2.4,ease:hes},.3)
     .fromTo(M,{clipPath:C0},{clipPath:C1,duration:2.2,ease:'power2.out'},.5)
     .to({},{duration:.1},9.9);
  }
  var PJ=window.PROJECTS||[],N=PJ.length,pi=0,PX=$('#projects'),po=$('.px-d'),dots=document.querySelectorAll('.px-dots button'),pxST=null,lastF=null,PT=reduce?.01:1,rr={c:22},gio=null;
  function rad(){po.style.borderRadius='50% 50% 0 0 / '+rr.c+'vh '+rr.c+'vh 0 0'}
  function setDot(i){pi=i;dots.forEach(function(b,j){b.classList.toggle('on',j===i);b.setAttribute('aria-current',j===i?'true':'false')})}
  setDot(0);PJ.forEach(function(d,i){if(d.bg&&!d.fill){var e=document.querySelectorAll('.px-img')[i];e.style.background=d.bg;e.classList.add('nb')}});
  /* case study: the page rises on a curved edge that flattens; the title lands word by word, stretched flat, then settles. Images load from images/<slug>/ and fall back to the line panel until the file exists. */
  function fig(i,k,src,cap,cls,d,sh){var w=document.querySelectorAll('.px-s')[i].querySelector('.wv').outerHTML,t='';if(d.bg)t+='background:'+d.bg+';';if(sh&&sh.r)t+='aspect-ratio:'+sh.r+';';
    return'<figure'+(sh&&sh.full?' class="full"':'')+'><div class="'+cls+(d.bg?' nb':'')+' q'+((i+k)%6+1)+'"'+(t?' style="'+t+'"':'')+'>'+w+'<img src="'+src+'" alt="'+(cap||'')+'" loading="'+(k===0?'eager':'lazy')+'" decoding="async"'+(k===0?' fetchpriority="high"':'')+' onerror="this.remove()"></div>'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>'}
  function block(x){var b=x.p?'<p>'+x.p+'</p>':x.l?'<ul class="px-l">'+x.l.map(function(y){return'<li>'+y+'</li>'}).join('')+'</ul>':'<dl class="px-kv">'+x.kv.map(function(y){return'<div><dt>'+y[0]+'</dt><dd>'+y[1]+'</dd></div>'}).join('')+'</dl>';return'<h4>'+x.h+'</h4><div>'+b+'</div>'}
  function openP(i){var d=PJ[i],im=po.querySelector('.px-di'),ln=[];lastF=document.activeElement;pi=i;
    po.querySelector('.px-dt').innerHTML=d.t.split(' ').map(function(w){return'<span class="pw">'+w+'</span>'}).join(' ');
    if(d.demo)ln.push('<a href="'+d.demo+'" target="_blank" rel="noopener">Live demo</a>');if(d.gh)ln.push('<a href="'+d.gh+'" target="_blank" rel="noopener">GitHub</a>');
    po.querySelector('.px-mt').innerHTML='<div><span>Category</span>'+d.cat+'</div>'+(d.tech.length?'<div><span>Technologies</span>'+d.tech.join(', ')+'</div>':'')+(ln.length?'<div><span>Links</span>'+ln.join('')+'</div>':'');
    im.innerHTML=fig(i,0,'images/'+d.slug+'/hero.webp','','px-fi',d,null).replace(/^<figure>|<\/figure>$/g,'');im.className='px-di q'+(i%6+1);
    po.querySelector('.px-sum').textContent=d.d;
    po.querySelector('.px-story').innerHTML=(d.story||[]).map(block).join('');
    var g=po.querySelector('.px-gal');g.innerHTML=d.shots.map(function(s,k){return fig(i,k+1,'images/'+d.slug+'/'+(k+1)+'.webp',s.c,'px-fi',d,s)}).join('');
    if(gio)gio.disconnect();gio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');gio.unobserve(e.target)}})},{root:po.querySelector('.px-ds'),threshold:.15});
    g.querySelectorAll('figure').forEach(function(f){gio.observe(f)});
    var nx=PJ[(i+1)%N];po.querySelector('.px-nx b').textContent=nx.t;
    po.querySelector('.px-ds').scrollTop=0;po.hidden=false;lenis&&lenis.stop();
    gsap.killTweensOf([po,rr]);rr.c=22;rad();
    gsap.fromTo(po,{yPercent:100},{yPercent:0,duration:1.1*PT,ease:'expo.inOut'});
    gsap.to(rr,{c:0,duration:1.1*PT,ease:'power2.in',onUpdate:rad});
    gsap.fromTo(po.querySelectorAll('.px-dt .pw'),{yPercent:60,scaleY:.15,scaleX:1.5,opacity:0,transformOrigin:'0 100%'},{yPercent:0,scaleY:1,scaleX:1,opacity:1,stagger:.08,duration:1.2*PT,ease:'expo.out',delay:.6*PT});
    gsap.fromTo(im,{clipPath:'inset(22% 14% 0% 14%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.4*PT,ease:'expo.out',delay:.85*PT});
    gsap.fromTo('.px-mt',{y:30,opacity:0},{y:0,opacity:1,duration:1*PT,ease:'expo.out',delay:1*PT});
    po.querySelector('.px-x').focus({preventScroll:true})}
  function closeP(){if(po.hidden)return;gsap.killTweensOf([po,rr]);
    gsap.to(rr,{c:22,duration:.8*PT,ease:'power2.out',onUpdate:rad});
    gsap.to(po,{yPercent:100,duration:.8*PT,ease:'expo.inOut',onComplete:function(){po.hidden=true;lenis&&lenis.start();lastF&&lastF.focus&&lastF.focus({preventScroll:true})}})}
  PX.addEventListener('click',function(e){var s=e.target.closest('.px-s'),v=e.target.closest('.px-view');if(!s&&!v)return;e.preventDefault();if(v)playSound(sounds.project);openP(s?+s.dataset.i:pi)});
  po.querySelector('.px-x').addEventListener('click',closeP);po.querySelector('.px-nx').addEventListener('click',function(){openP((pi+1)%N)});
  addEventListener('keydown',function(e){if(e.key==='Escape')closeP()});
  dots.forEach(function(b){b.addEventListener('click',function(){if(!pxST)return;var y=pxST.start+(pxST.end-pxST.start)*(+b.dataset.i)/(N-1);lenis?lenis.scrollTo(y):scrollTo(0,y)})});
  /* pinned: scrolling lifts the track one project at a time and snaps; scroll speed bends the images */
  function projects(pin){
    if(!pin||html.classList.contains('flat'))return;
    var tr=$('.px-tr'),sl=gsap.utils.toArray('.px-s'),dm=$('#pxdm'),w={s:0},last=0;
    var k=gsap.to(tr,{y:function(){return -(N-1)*.74*innerHeight},ease:'none',scrollTrigger:{trigger:PX,start:'top top',end:'+='+(N-1)*90+'%',pin:true,scrub:.4,invalidateOnRefresh:true,
      snap:{snapTo:1/(N-1),duration:{min:.3,max:.7},ease:'power2.inOut'},
      onUpdate:function(s){var f=s.progress*(N-1);setDot(Math.round(f));sl.forEach(function(e,j){e.querySelector('.px-t').style.opacity=Math.max(0,1-Math.abs(f-j)*1.8)})}}});
    pxST=k.scrollTrigger;
    function tick(){var v=pxST.isActive?Math.min(70,Math.abs(pxST.getVelocity())*.035):0;w.s+=(v-w.s)*.14;
      if(Math.abs(w.s-last)>.2||(w.s<.2&&last)){last=w.s<.2?0:w.s;dm.setAttribute('scale',last.toFixed(1));PX.classList.toggle('wp',last>.4)}}
    gsap.ticker.add(tick);
    return function(){gsap.ticker.remove(tick);pxST=null}
  }
  mm.add('(min-width:721px)',function(){skills(1);return projects(1)});
  mm.add('(max-width:720px)',function(){skills(0);projects(0)});
  gsap.from('.fi,.f-grid>div,.f-bt,.copy',{y:40,opacity:0,stagger:.08,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.fi',start:'top 92%'}});
  gsap.from('.cta',{yPercent:110,duration:1.5,ease:'expo.out',scrollTrigger:{trigger:'footer',start:'top 35%'}});
  $('.nm').addEventListener('pointerover',function(e){var c=e.target.closest&&e.target.closest('.ch');if(c&&!c._b){c._b=1;gsap.fromTo(c,{yPercent:0},{yPercent:-14,duration:.3,ease:'power2.out',yoyo:true,repeat:1,onComplete:function(){c._b=0}})}});
  if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.nbtn,.cta').forEach(function(b){
    var qx=gsap.quickTo(b,'x',{duration:.6,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.6,ease:'power3'});
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.3);qy((e.clientY-r.top-r.height/2)*.3)});
    b.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
  gsap.from('.fh span',{yPercent:30,opacity:0,stagger:.12,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.fh',start:'top 90%'}});
})();
