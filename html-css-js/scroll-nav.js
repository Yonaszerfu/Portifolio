(function(){
  'use strict';

  // Scroll navigator sections — edit, reorder, add, or remove { id, label, icon } items in page order.
  // Supported icons: 'home', 'user', 'cap', 'code', 'briefcase', 'folder', 'quote', 'envelope'.
  var SCROLL_NAV_SECTIONS=[
    {id:'top',label:'Home',icon:'home'},
    {id:'about',label:'About',icon:'user'},
    {id:'education',label:'Education',icon:'cap'},
    {id:'stack',label:'Skills',icon:'code'},
    {id:'work',label:'Services',icon:'briefcase'},
    {id:'projects',label:'Projects',icon:'folder'},
    {id:'testimonials',label:'Testimonials',icon:'quote'},
    {id:'contact',label:'Contact',icon:'envelope'}
  ];

  var navEl=document.getElementById('scroll-nav');
  if(!navEl){return;}

  var SVG_NS='http://www.w3.org/2000/svg';
  var ICON_PATHS={
    home:['M3 10.5L12 3l9 7.5','M5 9.5V20h5v-6h4v6h5V9.5'],
    user:['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2','M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
    cap:['M22 10L12 5 2 10l10 5 10-5z','M6 12.5v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5'],
    code:['M8 8l-5 4 5 4','M16 8l5 4-5 4'],
    briefcase:['M3 7h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z','M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
    folder:['M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v2H2V6z','M2 10h20l-2 9a2 2 0 0 1-2 1H6a2 2 0 0 1-2-1l-2-9z'],
    quote:['M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v6a5 5 0 0 1-5 5','M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v6a5 5 0 0 1-5 5'],
    envelope:['M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z','M2 7l10 6 10-6']
  };

  var createIconSvg=function(iconName){
    var svg=document.createElementNS(SVG_NS,'svg');
    svg.setAttribute('class','scroll-nav-icon');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','2');
    svg.setAttribute('stroke-linecap','round');
    svg.setAttribute('stroke-linejoin','round');
    svg.setAttribute('aria-hidden','true');
    var paths=ICON_PATHS[iconName]||ICON_PATHS.home;
    paths.forEach(function(d){
      var path=document.createElementNS(SVG_NS,'path');
      path.setAttribute('d',d);
      svg.appendChild(path);
    });
    return svg;
  };

  var motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
  var dictMap=window.PORTFOLIO_TRANSLATIONS||{};
  var getLang=function(){
    var l=document.documentElement.getAttribute('lang');
    return l==='am'?'am':'en';
  };
  var getScrollDict=function(lang){
    var d=dictMap[lang]||dictMap.en||{};
    return d.scrollNav||{};
  };

  var activeSections=SCROLL_NAV_SECTIONS.map(function(item){
    var target=item.id==='top'
      ?(document.querySelector('.hero')||document.getElementById('top'))
      :document.getElementById(item.id);
    return target?{id:item.id,label:item.label,icon:item.icon,el:target}:null;
  }).filter(Boolean);

  if(!activeSections.length){return;}

  var listWrap=document.createElement('div');
  listWrap.className='scroll-nav-list-wrap';

  var track=document.createElement('div');
  track.className='scroll-nav-track';
  track.setAttribute('aria-hidden','true');

  var progressEl=document.createElement('span');
  progressEl.className='scroll-nav-progress';
  track.appendChild(progressEl);

  var listEl=document.createElement('ol');
  listEl.className='scroll-nav-list';

  var itemRefs=[];
  activeSections.forEach(function(sec){
    var li=document.createElement('li');
    li.className='scroll-nav-item';

    var a=document.createElement('a');
    a.className='scroll-nav-link';
    a.href='#'+sec.id;
    a.setAttribute('aria-label',sec.label);
    a.appendChild(createIconSvg(sec.icon));

    var tooltip=document.createElement('span');
    tooltip.className='scroll-nav-tooltip';
    tooltip.setAttribute('aria-hidden','true');
    tooltip.textContent=sec.label;

    a.addEventListener('click',function(e){
      e.preventDefault();
      var behavior=motionQuery.matches?'auto':'smooth';
      if(sec.id==='top'){
        window.scrollTo({top:0,behavior:behavior});
      }else{
        sec.el.scrollIntoView({behavior:behavior});
      }
      setActiveSection(sec.id);
    });

    li.appendChild(a);
    li.appendChild(tooltip);
    listEl.appendChild(li);
    itemRefs.push({id:sec.id,baseLabel:sec.label,li:li,link:a,tooltip:tooltip,el:sec.el});
  });

  listWrap.appendChild(track);
  listWrap.appendChild(listEl);

  var topBtn=document.createElement('button');
  topBtn.type='button';
  topBtn.className='scroll-nav-top';
  topBtn.setAttribute('aria-label','Back to top');

  var ring=document.createElement('span');
  ring.className='scroll-nav-top-ring';
  ring.setAttribute('aria-hidden','true');

  var avatar=document.createElement('span');
  avatar.className='scroll-nav-avatar';

  var img=document.createElement('img');
  img.src='images/yonas.jpg';
  img.alt='Photo of Yonas Zerfu';
  img.width=52;
  img.height=52;

  var initials=document.createElement('span');
  initials.className='scroll-nav-initials';
  initials.setAttribute('aria-hidden','true');
  initials.textContent='YZ';
  initials.hidden=true;

  var showInitialsFallback=function(){
    img.hidden=true;
    initials.hidden=false;
  };
  img.addEventListener('error',showInitialsFallback);
  if(img.complete&&img.naturalWidth===0){showInitialsFallback();}

  avatar.appendChild(img);
  avatar.appendChild(initials);

  var statusDot=document.createElement('span');
  statusDot.className='scroll-nav-status';
  statusDot.title='Available';
  statusDot.setAttribute('aria-hidden','true');

  var statusSr=document.createElement('span');
  statusSr.className='sr-only';
  statusSr.textContent='Available';

  topBtn.appendChild(ring);
  topBtn.appendChild(avatar);
  topBtn.appendChild(statusDot);
  topBtn.appendChild(statusSr);

  topBtn.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:motionQuery.matches?'auto':'smooth'});
    setActiveSection('top');
  });

  var topWrap=document.createElement('div');
  topWrap.className='scroll-nav-top-wrap';
  topWrap.appendChild(topBtn);

  navEl.textContent='';
  navEl.appendChild(listWrap);
  navEl.appendChild(topWrap);

  var currentActiveId=activeSections[0].id;
  var setActiveSection=function(id){
    var activeIdx=itemRefs.findIndex(function(item){return item.id===id;});
    if(activeIdx===-1){return;}
    currentActiveId=id;
    itemRefs.forEach(function(item,idx){
      var isActive=idx===activeIdx;
      var isPassed=idx<activeIdx;
      var isFar=Math.abs(idx-activeIdx)>2;
      item.li.classList.toggle('is-active',isActive);
      item.li.classList.toggle('is-passed',isPassed);
      if(isFar){item.li.setAttribute('data-far','true');}
      else{item.li.removeAttribute('data-far');}
      if(isActive){item.link.setAttribute('aria-current','true');}
      else{item.link.removeAttribute('aria-current');}
    });
    if(typeof window.__portfolioSyncNav==='function'){
      window.__portfolioSyncNav(id);
    }
  };

  var visibleRatios={};
  if('IntersectionObserver' in window){
    var observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        var match=activeSections.find(function(sec){return sec.el===entry.target;});
        if(!match){return;}
        if(entry.isIntersecting){visibleRatios[match.id]=entry.intersectionRatio;}
        else{delete visibleRatios[match.id];}
      });
      if(window.scrollY<80){setActiveSection('top');return;}
      var maxScroll=document.documentElement.scrollHeight-window.innerHeight;
      if(maxScroll>0&&window.scrollY>=maxScroll-4){
        setActiveSection(activeSections[activeSections.length-1].id);
        return;
      }
      var bestId=null;
      var bestRatio=-1;
      activeSections.forEach(function(sec){
        var ratio=visibleRatios[sec.id];
        if(ratio!==undefined&&ratio>bestRatio){bestRatio=ratio;bestId=sec.id;}
      });
      if(bestId&&bestId!==currentActiveId){setActiveSection(bestId);}
    },{rootMargin:'-40% 0px -50% 0px',threshold:[0,0.1,0.25,0.5]});

    activeSections.forEach(function(sec){observer.observe(sec.el);});
  }

  var scrollRaf=0;
  var updateScrollState=function(){
    scrollRaf=0;
    var y=window.scrollY;
    var maxScroll=document.documentElement.scrollHeight-window.innerHeight;
    var ratio=maxScroll>0?Math.min(1,Math.max(0,y/maxScroll)):0;
    progressEl.style.height=(ratio*100).toFixed(2)+'%';
    navEl.setAttribute('data-scrolled',y>200?'true':'false');
    if(y<80&&currentActiveId!=='top'){
      setActiveSection('top');
    }else if(maxScroll>0&&y>=maxScroll-4){
      var lastId=activeSections[activeSections.length-1].id;
      if(currentActiveId!==lastId){setActiveSection(lastId);}
    }
  };

  window.addEventListener('scroll',function(){
    if(!scrollRaf){scrollRaf=requestAnimationFrame(updateScrollState);}
  },{passive:true});
  window.addEventListener('resize',function(){
    if(!scrollRaf){scrollRaf=requestAnimationFrame(updateScrollState);}
  },{passive:true});

  var siteHeader=document.getElementById('site-header');
  var syncMenuState=function(){
    var open=Boolean(siteHeader&&siteHeader.getAttribute('data-menu')==='open');
    navEl.setAttribute('data-menu-open',open?'true':'false');
  };
  if(siteHeader&&'MutationObserver' in window){
    var menuObserver=new MutationObserver(syncMenuState);
    menuObserver.observe(siteHeader,{attributes:true,attributeFilter:['data-menu']});
  }
  syncMenuState();

  var applyLabels=function(lang){
    var sDict=getScrollDict(lang);
    var secLabels=sDict.sections||{};
    navEl.setAttribute('aria-label',sDict.aria||'Page sections');
    topBtn.setAttribute('aria-label',sDict.backTopAria||'Back to top');
    var availText=sDict.available||'Available';
    statusDot.title=availText;
    statusSr.textContent=availText;
    itemRefs.forEach(function(item){
      var text=secLabels[item.id]||item.baseLabel;
      item.link.setAttribute('aria-label',text);
      item.tooltip.textContent=text;
    });
  };

  window.addEventListener('lang:change',function(e){
    applyLabels((e.detail&&e.detail.lang)||getLang());
  });

  applyLabels(getLang());
  setActiveSection('top');
  updateScrollState();
})();
