(function(){
  // Contact & social icon links — edit label, href, icon, and ariaLabel here (used in both Hero and Contact)
  var CONTACT_LINKS=[
    {
      label:'LinkedIn',
      href:'https://www.linkedin.com/in/yonas-zerfu-730067334',
      icon:'linkedin',
      ariaLabel:'Yonas Zerfu on LinkedIn',
      title:'LinkedIn: Yonas Zerfu',
      external:true
    },
    {
      label:'Telegram',
      href:'https://t.me/gigibryant',
      icon:'telegram',
      ariaLabel:'Yonas on Telegram, @gigibryant',
      title:'Telegram: @gigibryant',
      external:true
    },
    {
      label:'GitHub',
      href:'https://github.com/Yonaszerfu',
      icon:'github',
      ariaLabel:'Yonas on GitHub, Yonaszerfu',
      title:'GitHub: Yonaszerfu',
      external:true
    },
    {
      label:'Email',
      href:'mailto:yonaszerfu5@gmail.com?subject=Hello%20Yonas',
      icon:'email',
      ariaLabel:'Email Yonas at yonaszerfu5@gmail.com',
      title:'Email yonaszerfu5@gmail.com'
    },
    {
      label:'Phone',
      href:'tel:+251915085082',
      icon:'phone',
      ariaLabel:'Call Yonas on 0915085082',
      title:'Call 0915085082'
    }
  ];

  // Education timeline data (oldest to newest). Add new entries (such as certificates or courses) BEFORE the "current" entry.
  var EDUCATION_DATA=[
    {
      date:'',
      school:'St. Joseph Catholic School',
      title:'Primary and secondary education',
      detail:'',
      current:false
    },
    {
      date:'',
      school:'Rasmi Private School',
      title:'Studied English and Somali, building strong skills in speaking, reading, and writing in both languages.',
      detail:'',
      current:false
    },
    {
      date:'',
      school:'Dire Dawa University',
      title:'Pursuing a BSc in Information Technology',
      detail:'School of Computer',
      current:true
    }
  ];

  // Current Studies card data — edit values (including progress %) here
  var UNIVERSITY_DATA={
    university:'Dire Dawa University',
    institute:'Institute of Technology',
    school:'School of Computing',
    degree:'BSc in Information Technology',
    focus:'Focusing on Computer Network, Operating System, OOP, AI, ML&NLP and Web/Mobile Development.',
    status:'4th Year, 1st Semester (Completing)',
    progress:90,
    graduation:'Expected Graduation: July 2027',
    gpa:'GPA: Excellent Standing'
  };

  // Testimonials data — edit, reorder, or add testimonials here (each item has quote, name, and role)
  var TESTIMONIALS_DATA=[
    {
      quote:'During his time with us, Yonas solved many PC and printer problems, from slow computers and software errors to printers that would not connect. He worked carefully in a busy office, treated everyone with respect and taught our staff simple steps to avoid the same problems.',
      name:'Yusuf Ahmed',
      role:'Director of Customs Commission'
    },
    {
      quote:'Yonas designed our posters and handled the photos and posts for our event. Everything was ready before the deadline, and many people told us it looked professional.',
      name:'Teshome Getachew',
      role:'Singer'
    },
    {
      quote:'Yonas learns fast and finishes what he starts. His final project showed strong skills in both the back end and the design, and he took feedback well.',
      name:'Mr. Kumkumo',
      role:'Lecturer of Dire Dawa University'
    }
  ];

  // Certifications data — add, remove, or edit certificates here
  var CERTIFICATIONS_DATA=[
    {provider:'Safaricom Talent Cloud',course:'Full Stack Web Development'},
    {provider:'Cisco',course:'Networking Technician'},
    {provider:'Venture Meda & iceaddis',course:'E-commerce'},
    {provider:'Cursa',course:'UI/UX Design'},
    {provider:'5 Million Coders',course:'Programming'}
  ];

  // Stack & Process cards — add, remove, or edit card titles and descriptions here
  var PROCESS_CARDS=[
    {
      title:'Design with intention',
      text:'I start with structure, hierarchy and a clear story, so the interface supports the message instead of just decorating it.'
    },
    {
      title:'Build for clarity',
      text:'I write code that stays readable, scalable and practical, so it is easy to improve and maintain in the future.'
    },
    {
      title:'Ship with purpose',
      text:'Every section, animation and interaction should add to the experience and never distract from it.'
    }
  ];

  // Services cards — edit, add, or remove { icon, title, description } items below to update the Services grid
  var SERVICES_DATA=[
    {
      icon:'layers',
      title:'Full-Stack Development',
      description:'I build end-to-end web applications, from responsive user interfaces to APIs, servers and databases, for reliable, scalable products.'
    },
    {
      icon:'phone',
      title:'Mobile Apps',
      description:'I build native or cross-platform iOS and Android applications with smooth navigation, offline support and device-level integrations.'
    },
    {
      icon:'brain',
      title:'AI Integration',
      description:'I add chatbots, automation workflows and applied ML features into existing products, with proper evaluation, latency control and smart features that save time.'
    },
    {
      icon:'palette',
      title:'Graphic Design',
      description:'I design visual identities, UI assets, marketing materials and clear design systems that communicate brand value consistently.'
    },
    {
      icon:'cart',
      title:'E-commerce',
      description:'I design and build storefronts with catalog management, checkout flows, payment gateways and order tracking.'
    },
    {
      icon:'pencil',
      title:'Product Design',
      description:'I design intuitive, user-centered interfaces and flows focused on clarity, usability and real user needs.'
    },
    {
      icon:'git-branch',
      title:'Version Control',
      description:'I manage codebases with Git workflows, branching strategies, code reviews and CI/CD hooks to keep releases predictable and collaborative.'
    },
    {
      icon:'languages',
      title:'Communication',
      description:'Helping technical teams and diverse stakeholders understand each other by translating complex ideas clearly in English, Amharic, Somali and Oromo.'
    }
  ];

  // Latest Projects data — add one object per project below:
  // {
  //   title: 'Project Title',
  //   category: 'Web App',
  //   description: 'Short summary shown on hover.',
  //   tags: ['HTML', 'CSS', 'JS'],
  //   image: 'images/projects/project-1.jpg',
  //   liveUrl: 'https://...', // leave '' to hide live button
  //   github: 'https://...'   // leave '' to hide GitHub button
  // }
  var PROJECTS_DATA=[
    {
      title:'Movie Watch List',
      category:'App',
      description:'A movie and series tracking app that helps users discover titles and keep a personal list of what to watch. Users can browse new and trending releases, search for any title, and see details such as ratings, posters and trailers.',
      tags:['UI/UX','Android Studio','Streaming UI'],
      image:'images/projects/project-1.jpg',
      liveUrl:'',
      github:'https://github.com/Yonaszerfu?tab=repositories'
    },
    {
      title:'Creative Portfolio',
      category:'UI/UX Design',
      description:'Understanding the needs of clients and users, researching the audience and competitors, and planning the structure with user flows, sitemaps and wireframes. Building clickable prototypes to test ideas and collect feedback, and handing over accurate design files and assets to developers.',
      tags:['Figma','Wireframes','Prototyping'],
      image:'images/projects/project-2.jpg',
      liveUrl:'',
      github:'https://github.com/Yonaszerfu?tab=repositories'
    },
    {
      title:'HMS (Hospital Management System)',
      category:'Windows Desktop App',
      description:'A system that digitizes a hospital’s daily work in one platform. It handles patient registration and records, doctor and staff management, appointment booking, billing, pharmacy and lab details, and reports.',
      tags:['C#','ASP.NET','PostgreSQL'],
      image:'images/projects/project-3.jpg',
      liveUrl:'',
      github:'https://github.com/Yonaszerfu?tab=repositories'
    },
    {
      title:'Daily Bible Verse Telegram Bot',
      category:'Telegram Bot',
      description:'A Telegram bot that automatically sends daily Bible verses, short and easy to memorize, so people can carry them through the day.',
      tags:['Telegram Bot','Automation','Mini App'],
      image:'images/projects/telegram-bot.jpg',
      liveUrl:'',
      github:''
    },
    {
      title:'Emerta Public Library Website',
      category:'Website',
      description:'A website for Emerta Library, a public library in Dire Dawa drawn from PM Abiy Ahmed’s book “Medemer,” with the aim of promoting a reading culture and improving public access to knowledge.',
      tags:['HTML','JS','Node.js','MySQL'],
      image:'images/projects/emerta-library.jpg',
      liveUrl:'',
      github:'https://github.com/Yonaszerfu?tab=repositories'
    },
    {
      title:'Payment System',
      category:'Web & Mobile App',
      badge:'Coming Soon',
      description:'An upcoming web and mobile app payment system for secure online payments in Ethiopian birr (ETB), with checkout, transaction tracking, and digital receipts.',
      tags:['React','Java','PostgreSQL','REST API'],
      image:'images/projects/payment-system.jpg',
      liveUrl:'',
      github:''
    }
  ];

  // About info cards — edit, add, or remove { icon, label, title, description } items below
  var INFO_CARDS_DATA=[
    {
      icon:'location.png',
      label:'LOCATION',
      title:'Dire Dawa',
      description:'Ethiopia'
    },
    {
      icon:'language.png',
      label:'LANGUAGES',
      title:'English · Amharic',
      description:'Af-Somali · Oromifa'
    },
    {
      icon:'graduation-hat.png',
      label:'EDUCATION',
      title:'Dire Dawa University',
      description:'BSc in Information Technology'
    },
    {
      icon:'status.png',
      label:'STATUS',
      title:'Open to Work',
      description:'Freelance & full-time · Remote'
    }
  ];

  var root=document.documentElement,btn=document.getElementById('theme');
  var introLoader=document.getElementById('intro-loader');
  var introActive=Boolean(introLoader&&root.hasAttribute('data-intro'));
  root.setAttribute('lang','en');

  btn.setAttribute('aria-pressed',root.getAttribute('data-theme')==='light'?'false':'true');
  btn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',next);
    btn.setAttribute('aria-pressed',next==='dark'?'true':'false');
    try{localStorage.setItem('theme',next);}catch(e){}
  });
  var yrEl=document.getElementById('yr');
  if(yrEl){yrEl.textContent=new Date().getFullYear();}

  var SOCIAL_SVG={
    telegram:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 3.5L2.8 10.7c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.5c.2.6 1 .8 1.5.3l2.7-2.6 4.7 3.5c.6.4 1.5.1 1.7-.7L22.5 4.8c.2-.9-.3-1.6-1-1.3z"/><path d="M7.4 13.9L19 6.5"/></svg>',
    github:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"/></svg>',
    email:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6.1 6.1l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>'
  };

  document.querySelectorAll('[data-social-links]').forEach(function(container){
    var showLabels=container.classList.contains('contact-social');
    container.textContent='';
    CONTACT_LINKS.forEach(function(item,idx){
      var link=document.createElement('a');
      link.className='social-btn';
      link.style.setProperty('--i',String(idx));
      link.href=item.href;
      link.setAttribute('aria-label',item.ariaLabel);
      link.setAttribute('title',item.title);
      if(item.external){
        link.target='_blank';
        link.rel='noopener noreferrer';
      }
      link.innerHTML=SOCIAL_SVG[item.icon]||'';
      if(showLabels){
        var label=document.createElement('span');
        label.className='social-label';
        label.textContent=item.label;
        link.appendChild(label);
      }
      container.appendChild(link);
    });
  });

  var aboutSection=document.getElementById('about');
  var infoCardsList=document.getElementById('info-cards');
  if(aboutSection&&infoCardsList&&INFO_CARDS_DATA.length){
    infoCardsList.textContent='';
    INFO_CARDS_DATA.forEach(function(item,idx){
      var li=document.createElement('li');
      li.className='info-card';
      li.tabIndex=0;
      li.style.setProperty('--i',String(idx));

      var icon=document.createElement('img');
      icon.className='info-card-icon';
      icon.src='images/icons/'+item.icon;
      icon.alt='';
      icon.width=36;
      icon.height=36;
      icon.setAttribute('aria-hidden','true');
      icon.addEventListener('error',function(){icon.style.visibility='hidden';});

      var labelEl=document.createElement('span');
      labelEl.className='info-card-label';
      labelEl.textContent=item.label;

      var titleEl=document.createElement('h3');
      titleEl.className='info-card-title';
      titleEl.textContent=item.title;

      var descEl=document.createElement('p');
      descEl.className='info-card-desc';
      descEl.textContent=item.description;

      li.appendChild(icon);
      li.appendChild(labelEl);
      li.appendChild(titleEl);
      li.appendChild(descEl);
      infoCardsList.appendChild(li);
    });

    var infoMotionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
    var setupAboutReveal=function(){
      if(infoMotionQuery.matches||!('IntersectionObserver' in window)){
        aboutSection.setAttribute('data-about-reveal','visible');
        return;
      }
      aboutSection.setAttribute('data-about-reveal','pending');
      var infoObs=new IntersectionObserver(function(entries){
        if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.08;})){
          aboutSection.setAttribute('data-about-reveal','visible');
          infoObs.disconnect();
        }
      },{threshold:[0,0.08]});
      infoObs.observe(aboutSection);
      if(infoMotionQuery.addEventListener){
        infoMotionQuery.addEventListener('change',function(){
          if(infoMotionQuery.matches){
            aboutSection.setAttribute('data-about-reveal','visible');
            infoObs.disconnect();
          }
        });
      }
    };
    if(root.hasAttribute('data-intro')){
      window.addEventListener('intro:done',setupAboutReveal,{once:true});
    }else{
      setupAboutReveal();
    }
  }

  var eduSection=document.getElementById('education');
  var eduList=document.getElementById('edu-list');
  if(eduSection&&eduList&&EDUCATION_DATA.length){
    eduList.textContent='';
    EDUCATION_DATA.forEach(function(item,idx){
      var li=document.createElement('li');
      li.className='edu-item'+(item.current?' is-current':'');
      li.style.setProperty('--edu-i',String(idx));

      if(idx<EDUCATION_DATA.length-1){
        var lineEl=document.createElement('span');
        lineEl.className='edu-line';
        lineEl.setAttribute('aria-hidden','true');
        li.appendChild(lineEl);
      }
      var rippleEl=document.createElement('span');
      rippleEl.className='edu-ripple';
      rippleEl.setAttribute('aria-hidden','true');
      li.appendChild(rippleEl);

      var dateCol=document.createElement('div');
      dateCol.className='edu-date-col';
      if(item.date){
        var dateSpan=document.createElement('span');
        dateSpan.className='edu-date';
        dateSpan.textContent=item.date;
        dateCol.appendChild(dateSpan);
      }

      var body=document.createElement('div');
      body.className='edu-body';
      var school=document.createElement('h3');
      school.className='edu-school';
      school.textContent=item.school;
      if(item.current){
        var bodyHead=document.createElement('div');
        bodyHead.className='edu-body-head';
        bodyHead.appendChild(school);
        body.appendChild(bodyHead);
        var badge=document.createElement('span');
        badge.className='edu-badge';
        badge.textContent='Present';
        body.appendChild(badge);
      }else{
        body.appendChild(school);
      }

      var title=document.createElement('p');
      title.className='edu-title';
      title.textContent=item.title;
      body.appendChild(title);

      if(item.detail){
        var detail=document.createElement('p');
        detail.className='edu-detail';
        detail.textContent=item.detail;
        body.appendChild(detail);
      }

      li.appendChild(dateCol);
      li.appendChild(body);
      eduList.appendChild(li);
    });

    function updateEduOrigins(){
      var listCs=getComputedStyle(eduList);
      var axisX=parseFloat(listCs.getPropertyValue('--edu-axis'))||220;
      var dotY=parseFloat(listCs.getPropertyValue('--edu-dot-y'))||14.5;
      var items=eduList.querySelectorAll('.edu-item');
      items.forEach(function(li){
        var body=li.querySelector('.edu-body');
        if(!body){return;}
        var origX=axisX-body.offsetLeft;
        var origY=dotY-body.offsetTop;
        body.style.setProperty('--edu-origin',origX.toFixed(1)+'px '+origY.toFixed(1)+'px');
      });
    }

    var eduMotionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
    var eduObserver=null;
    var eduRevealed=false;
    function setupEduReveal(){
      updateEduOrigins();
      if(eduMotionQuery.matches||!('IntersectionObserver' in window)){
        eduRevealed=true;
        eduSection.setAttribute('data-reveal','visible');
        return;
      }
      if(eduRevealed){return;}
      eduSection.setAttribute('data-reveal','pending');
      if(!eduObserver){
        eduObserver=new IntersectionObserver(function(entries){
          if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.08;})){
            eduRevealed=true;
            updateEduOrigins();
            eduSection.setAttribute('data-reveal','visible');
            if(eduObserver){eduObserver.disconnect();eduObserver=null;}
          }
        },{threshold:[0,0.08]});
        eduObserver.observe(eduSection);
      }
      if(eduMotionQuery.addEventListener){
        eduMotionQuery.addEventListener('change',function(){
          if(eduMotionQuery.matches){
            eduRevealed=true;
            if(eduObserver){eduObserver.disconnect();eduObserver=null;}
            eduSection.setAttribute('data-reveal','visible');
          }
        });
      }
    }
    window.addEventListener('resize',updateEduOrigins,{passive:true});
    setupEduReveal();
  }

  var uniSection=document.getElementById('university');
  var uniTrack=document.getElementById('uni-progress-track');
  var uniFill=document.getElementById('uni-progress-fill');
  var uniPctEl=document.getElementById('uni-progress-pct');
  var uniTargetPct=Math.max(0,Math.min(100,Number(UNIVERSITY_DATA.progress)||0));

  if(uniSection&&uniTrack&&uniFill&&uniPctEl){
    uniTrack.setAttribute('aria-valuenow',String(uniTargetPct));
    uniFill.style.width=uniTargetPct+'%';
    var uniMotionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
    var uniDelayTimer=0;
    var uniRafId=0;
    var uniObserver=null;
    var uniIsActive=false;

    function cancelUniTimers(){
      if(uniDelayTimer){clearTimeout(uniDelayTimer);uniDelayTimer=0;}
      if(uniRafId){cancelAnimationFrame(uniRafId);uniRafId=0;}
    }

    function showFinalUniProgress(){
      cancelUniTimers();
      uniFill.style.transform='scaleX(1)';
      uniPctEl.textContent=uniTargetPct+'%';
    }

    function resetUniReveal(){
      uniIsActive=false;
      cancelUniTimers();
      uniSection.setAttribute('data-uni-reveal','pending');
      uniFill.style.transform='scaleX(0)';
      uniPctEl.textContent='0%';
    }

    function runUniProgress(){
      cancelUniTimers();
      if(uniMotionQuery.matches){
        showFinalUniProgress();
        return;
      }
      uniFill.style.transform='scaleX(0)';
      uniPctEl.textContent='0%';
      uniDelayTimer=setTimeout(function(){
        uniDelayTimer=0;
        var duration=1600;
        var startTime=null;
        function step(timestamp){
          if(uniMotionQuery.matches){
            showFinalUniProgress();
            return;
          }
          if(!uniIsActive){return;}
          if(startTime===null){startTime=timestamp;}
          var elapsed=timestamp-startTime;
          var progress=Math.min(elapsed/duration,1);
          var eased=1-Math.pow(1-progress,3);
          uniFill.style.transform='scaleX('+eased.toFixed(4)+')';
          uniPctEl.textContent=Math.round(uniTargetPct*eased)+'%';
          if(progress<1){
            uniRafId=requestAnimationFrame(step);
          }else{
            uniRafId=0;
            showFinalUniProgress();
          }
        }
        uniRafId=requestAnimationFrame(step);
      },800);
    }

    function playUniReveal(){
      if(uniIsActive){return;}
      uniIsActive=true;
      uniSection.setAttribute('data-uni-reveal','visible');
      runUniProgress();
    }

    function setupUniReveal(){
      if(uniMotionQuery.matches||!('IntersectionObserver' in window)){
        uniSection.setAttribute('data-uni-reveal','visible');
        showFinalUniProgress();
        return;
      }
      resetUniReveal();
      if(!uniObserver){
        uniObserver=new IntersectionObserver(function(entries){
          if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.08;})){
            playUniReveal();
            if(uniObserver){uniObserver.disconnect();uniObserver=null;}
          }
        },{threshold:[0,0.08]});
        uniObserver.observe(uniSection);
      }
      if(uniMotionQuery.addEventListener){
        uniMotionQuery.addEventListener('change',function(){
          if(uniMotionQuery.matches){
            if(uniObserver){uniObserver.disconnect();uniObserver=null;}
            uniSection.setAttribute('data-uni-reveal','visible');
            showFinalUniProgress();
          }
        });
      }
    }

    setupUniReveal();

    var uniCardEl=document.getElementById('university-card');
    if(uniCardEl){
      var uniTapTimer=0;
      var uniTapStart=null;
      var clearUniTap=function(immediate){
        if(uniTapTimer){clearTimeout(uniTapTimer);uniTapTimer=0;}
        if(immediate){
          uniCardEl.classList.remove('is-tapped');
        }else{
          uniTapTimer=setTimeout(function(){
            uniTapTimer=0;
            uniCardEl.classList.remove('is-tapped');
          },220);
        }
      };
      uniCardEl.addEventListener('pointerdown',function(e){
        if(e.pointerType==='mouse'&&!(window.matchMedia&&window.matchMedia('(hover: none)').matches)){return;}
        clearUniTap(true);
        uniTapStart={x:e.clientX,y:e.clientY,id:e.pointerId};
        uniCardEl.classList.add('is-tapped');
      });
      uniCardEl.addEventListener('pointermove',function(e){
        if(!uniTapStart||uniTapStart.id!==e.pointerId){return;}
        if(Math.hypot(e.clientX-uniTapStart.x,e.clientY-uniTapStart.y)>10){
          uniTapStart=null;
          clearUniTap(true);
        }
      });
      uniCardEl.addEventListener('pointerup',function(){
        uniTapStart=null;
        clearUniTap(false);
      });
      uniCardEl.addEventListener('pointercancel',function(){
        uniTapStart=null;
        clearUniTap(true);
      });
    }
  }

  var motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
  var pointerQuery=matchMedia('(pointer: fine)');

  var hero=document.querySelector('.hero');
  var heroPhoto=document.querySelector('.hero-photo');
  if(heroPhoto){
    var hideMissingPhoto=function(){heroPhoto.hidden=true;};
    heroPhoto.addEventListener('error',hideMissingPhoto);
    if(heroPhoto.complete&&heroPhoto.naturalWidth===0){hideMissingPhoto();}
  }

  if(hero){
    var rafId=0,active=false,tx=0,ty=0,cx=0,cy=0;
    var step=function(){
      cx+=(tx-cx)*0.14;
      cy+=(ty-cy)*0.14;
      hero.style.setProperty('--mx',cx.toFixed(1)+'px');
      hero.style.setProperty('--my',cy.toFixed(1)+'px');
      if(Math.abs(tx-cx)>0.3||Math.abs(ty-cy)>0.3){
        rafId=requestAnimationFrame(step);
      }else{
        rafId=0;
      }
    };
    hero.addEventListener('pointermove',function(e){
      if(motionQuery.matches||!pointerQuery.matches){return;}
      var rect=hero.getBoundingClientRect();
      tx=e.clientX-rect.left;
      ty=e.clientY-rect.top;
      if(!active){
        active=true;cx=tx;cy=ty;
        hero.setAttribute('data-glow','active');
      }
      if(!rafId){rafId=requestAnimationFrame(step);}
    },{passive:true});
    hero.addEventListener('pointerleave',function(){
      active=false;
      hero.removeAttribute('data-glow');
    });
    if(motionQuery.addEventListener){
      motionQuery.addEventListener('change',function(){
        if(motionQuery.matches){
          active=false;
          hero.removeAttribute('data-glow');
          hero.style.removeProperty('--mx');
          hero.style.removeProperty('--my');
          if(rafId){cancelAnimationFrame(rafId);rafId=0;}
        }
      });
    }
  }

  var stack=document.getElementById('stack');
  if(stack){
    var skillCards=Array.prototype.slice.call(stack.querySelectorAll('.skill-card'));
    skillCards.forEach(function(card,idx){
      card.style.setProperty('--skill-i',String(idx));
      if(!card.hasAttribute('tabindex')){card.setAttribute('tabindex','0');}
      var numEl=card.querySelector('.skill-card-num');
      if(!numEl){
        numEl=document.createElement('span');
        numEl.className='skill-card-num';
        numEl.setAttribute('aria-hidden','true');
        card.insertBefore(numEl,card.firstChild);
      }
      numEl.textContent=String(idx+1).padStart(2,'0');
    });
    if('IntersectionObserver' in window){
      stack.setAttribute('data-in-view','false');
      var stackLoopObs=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.target===stack){
            stack.setAttribute('data-in-view',entry.isIntersecting?'true':'false');
          }
        });
      },{threshold:0.05});
      stackLoopObs.observe(stack);
    }else{
      stack.setAttribute('data-in-view','true');
    }
    if(!motionQuery.matches&&'IntersectionObserver' in window&&skillCards.length){
      var revealedCount=0;
      skillCards.forEach(function(card,idx){
        card.setAttribute('data-card-idx',String(idx));
        card.setAttribute('data-reveal','pending');
      });
      var skillObs=new IntersectionObserver(function(entries){
        var batch=[];
        entries.forEach(function(entry){
          if(entry.isIntersecting&&entry.target.getAttribute('data-reveal')!=='visible'){
            batch.push(entry.target);
          }
        });
        if(!batch.length){return;}
        batch.sort(function(a,b){
          return Number(a.getAttribute('data-card-idx'))-Number(b.getAttribute('data-card-idx'));
        });
        batch.forEach(function(card,order){
          card.style.setProperty('--card-delay',(order*0.14).toFixed(2)+'s');
          card.setAttribute('data-reveal','visible');
          skillObs.unobserve(card);
          revealedCount++;
        });
        if(revealedCount>=skillCards.length){skillObs.disconnect();}
      },{threshold:0.15});
      skillCards.forEach(function(card){skillObs.observe(card);});
      if(motionQuery.addEventListener){
        motionQuery.addEventListener('change',function(){
          if(motionQuery.matches){
            skillCards.forEach(function(card){
              card.style.setProperty('--card-delay','0s');
              card.setAttribute('data-reveal','visible');
            });
            skillObs.disconnect();
          }
        });
      }
    }else{
      skillCards.forEach(function(card){
        card.style.setProperty('--card-delay','0s');
        card.setAttribute('data-reveal','visible');
      });
    }

    var activeTapEls=[];
    var tapReleaseTimer=0;
    var tapStart=null;
    var clearSkillTap=function(immediate){
      if(tapReleaseTimer){clearTimeout(tapReleaseTimer);tapReleaseTimer=0;}
      var els=activeTapEls.slice();
      activeTapEls=[];
      if(!els.length){return;}
      if(immediate){
        els.forEach(function(el){el.classList.remove('is-tapped');});
      }else{
        tapReleaseTimer=setTimeout(function(){
          tapReleaseTimer=0;
          els.forEach(function(el){el.classList.remove('is-tapped');});
        },360);
      }
    };
    stack.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&!(window.matchMedia&&window.matchMedia('(hover: none)').matches)){return;}
      var card=e.target&&e.target.closest?e.target.closest('.skill-card'):null;
      var tag=e.target&&e.target.closest?e.target.closest('.skill-tag'):null;
      if(!card&&!tag){return;}
      clearSkillTap(true);
      tapStart={x:e.clientX,y:e.clientY,id:e.pointerId};
      if(card){card.classList.add('is-tapped');activeTapEls.push(card);}
      if(tag){tag.classList.add('is-tapped');activeTapEls.push(tag);}
    });
    stack.addEventListener('pointermove',function(e){
      if(!tapStart||tapStart.id!==e.pointerId){return;}
      if(Math.hypot(e.clientX-tapStart.x,e.clientY-tapStart.y)>10){
        tapStart=null;
        clearSkillTap(true);
      }
    });
    stack.addEventListener('pointerup',function(){
      tapStart=null;
      clearSkillTap(false);
    });
    stack.addEventListener('pointercancel',function(){
      tapStart=null;
      clearSkillTap(true);
    });
  }

  var processSection=document.getElementById('process');
  var processCardsList=document.getElementById('process-cards');
  if(processSection){
    var processHeadingEl=document.getElementById('process-heading');
    var processHeadEl=processSection.querySelector('.process-head');
    if(processHeadingEl){
      var rawProcHeading=(processHeadingEl.textContent||'How I approach the work.').trim();
      var procWords=rawProcHeading.split(/\s+/);
      processHeadingEl.textContent='';
      procWords.forEach(function(word,wIdx){
        if(wIdx>0){processHeadingEl.appendChild(document.createTextNode(' '));}
        var wordSpan=document.createElement('span');
        wordSpan.className='process-word';
        wordSpan.style.setProperty('--w',String(wIdx));
        wordSpan.textContent=word;
        if(wIdx===procWords.length-1){
          var ulWrap=document.createElement('span');
          ulWrap.className='title-underline-target';
          ulWrap.appendChild(wordSpan);
          processHeadingEl.appendChild(ulWrap);
        }else{
          processHeadingEl.appendChild(wordSpan);
        }
      });
    }
    var processCards=[];
    if(processCardsList&&PROCESS_CARDS.length){
      processCardsList.textContent='';
      PROCESS_CARDS.forEach(function(item,idx){
        var li=document.createElement('li');
        li.className='process-card';
        li.tabIndex=0;
        li.style.setProperty('--i',String(idx));

        var h3=document.createElement('h3');
        h3.textContent=item.title;

        var p=document.createElement('p');
        p.textContent=item.text;

        li.appendChild(h3);
        li.appendChild(p);
        processCardsList.appendChild(li);
        processCards.push(li);
      });

      var activeProcessCard=null;
      var processTapTimer=0;
      var processTapStart=null;
      var clearProcessTap=function(immediate){
        if(processTapTimer){clearTimeout(processTapTimer);processTapTimer=0;}
        var el=activeProcessCard;
        activeProcessCard=null;
        if(!el){return;}
        if(immediate){
          el.classList.remove('is-tapped');
        }else{
          processTapTimer=setTimeout(function(){
            processTapTimer=0;
            el.classList.remove('is-tapped');
          },220);
        }
      };
      processCardsList.addEventListener('pointerdown',function(e){
        if(e.pointerType==='mouse'&&!(window.matchMedia&&window.matchMedia('(hover: none)').matches)){return;}
        var card=e.target&&e.target.closest?e.target.closest('.process-card'):null;
        if(!card){return;}
        clearProcessTap(true);
        processTapStart={x:e.clientX,y:e.clientY,id:e.pointerId};
        activeProcessCard=card;
        card.classList.add('is-tapped');
      });
      processCardsList.addEventListener('pointermove',function(e){
        if(!processTapStart||processTapStart.id!==e.pointerId){return;}
        if(Math.hypot(e.clientX-processTapStart.x,e.clientY-processTapStart.y)>10){
          processTapStart=null;
          clearProcessTap(true);
        }
      });
      processCardsList.addEventListener('pointerup',function(){
        processTapStart=null;
        clearProcessTap(false);
      });
      processCardsList.addEventListener('pointercancel',function(){
        processTapStart=null;
        clearProcessTap(true);
      });
    }
    if('IntersectionObserver' in window){
      processSection.setAttribute('data-in-view','false');
      var processLoopObs=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.target===processSection){
            processSection.setAttribute('data-in-view',entry.isIntersecting?'true':'false');
          }
        });
      },{threshold:0.05});
      processLoopObs.observe(processSection);
    }else{
      processSection.setAttribute('data-in-view','true');
    }
    var procMobileMq=window.matchMedia('(max-width:899px)');
    var processSectionObs=null;
    var processHeadObs=null;
    var processCardsObs=null;
    var procHeadDone=false;
    var procSectionDone=false;
    var procCardsDone=processCards.map(function(){return false;});

    function disconnectProcessObs(){
      if(processSectionObs){processSectionObs.disconnect();processSectionObs=null;}
      if(processHeadObs){processHeadObs.disconnect();processHeadObs=null;}
      if(processCardsObs){processCardsObs.disconnect();processCardsObs=null;}
    }

    function setAllProcessVisible(){
      disconnectProcessObs();
      procHeadDone=true;
      procSectionDone=true;
      procCardsDone=processCards.map(function(){return true;});
      processSection.setAttribute('data-head-reveal','visible');
      processSection.setAttribute('data-reveal','visible');
      processCards.forEach(function(card){card.setAttribute('data-card-reveal','visible');});
    }

    function setupProcessReveal(){
      disconnectProcessObs();
      if(motionQuery.matches||!('IntersectionObserver' in window)){
        setAllProcessVisible();
        return;
      }
      if(procMobileMq.matches){
        processSection.removeAttribute('data-reveal');
        processSection.setAttribute('data-head-reveal',procHeadDone?'visible':'pending');
        processCards.forEach(function(card,i){
          card.setAttribute('data-card-reveal',procCardsDone[i]?'visible':'pending');
        });

        if(!procHeadDone&&processHeadEl){
          processHeadObs=new IntersectionObserver(function(entries){
            if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.2;})){
              procHeadDone=true;
              processSection.setAttribute('data-head-reveal','visible');
              if(processHeadObs){processHeadObs.disconnect();processHeadObs=null;}
            }
          },{threshold:[0,0.2]});
          processHeadObs.observe(processHeadEl);
        }

        var unrevealedCards=processCards.filter(function(_,i){return !procCardsDone[i];});
        if(unrevealedCards.length){
          processCardsObs=new IntersectionObserver(function(entries){
            entries.forEach(function(entry){
              if(entry.isIntersecting&&entry.intersectionRatio>=0.2){
                var cIdx=processCards.indexOf(entry.target);
                if(cIdx!==-1){procCardsDone[cIdx]=true;}
                entry.target.setAttribute('data-card-reveal','visible');
                if(processCardsObs){processCardsObs.unobserve(entry.target);}
              }
            });
          },{threshold:[0,0.2]});
          unrevealedCards.forEach(function(card){processCardsObs.observe(card);});
        }
      }else{
        processCards.forEach(function(card){card.removeAttribute('data-card-reveal');});
        processSection.setAttribute('data-head-reveal',procHeadDone?'visible':'pending');
        processSection.setAttribute('data-reveal',procSectionDone?'visible':'pending');
        if(!procSectionDone){
          processSectionObs=new IntersectionObserver(function(entries){
            if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.2;})){
              procHeadDone=true;
              procSectionDone=true;
              procCardsDone=processCards.map(function(){return true;});
              processSection.setAttribute('data-head-reveal','visible');
              processSection.setAttribute('data-reveal','visible');
              if(processSectionObs){processSectionObs.disconnect();processSectionObs=null;}
            }
          },{threshold:[0,0.2]});
          processSectionObs.observe(processSection);
        }
      }
    }

    setupProcessReveal();
    if(procMobileMq.addEventListener){
      procMobileMq.addEventListener('change',setupProcessReveal);
    }
    if(motionQuery.addEventListener){
      motionQuery.addEventListener('change',function(){
        if(motionQuery.matches){
          setAllProcessVisible();
        }else{
          setupProcessReveal();
        }
      });
    }
  }

  var SERVICE_ICONS={
    layers:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    phone:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    brain:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>',
    palette:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    cart:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
    pencil:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
    'git-branch':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
    languages:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>'
  };

  var workSection=document.getElementById('work');
  if(workSection){
    var servicesGridEl=document.getElementById('services-grid-list');
    if(servicesGridEl&&SERVICES_DATA.length){
      servicesGridEl.textContent='';
      SERVICES_DATA.forEach(function(item,idx){
        var card=document.createElement('article');
        card.className='skill-card service-card';
        card.tabIndex=0;
        card.style.setProperty('--i',String(idx));

        var head=document.createElement('div');
        head.className='skill-card-head';

        var iconWrap=document.createElement('span');
        iconWrap.className='skill-card-icon service-card-icon';
        iconWrap.setAttribute('aria-hidden','true');
        iconWrap.innerHTML=SERVICE_ICONS[item.icon]||SERVICE_ICONS.layers;

        var titlesWrap=document.createElement('div');
        titlesWrap.className='skill-card-titles';

        var titleEl=document.createElement('h4');
        titleEl.className='skill-card-title service-card-title';
        titleEl.textContent=item.title;

        titlesWrap.appendChild(titleEl);
        head.appendChild(iconWrap);
        head.appendChild(titlesWrap);

        var descEl=document.createElement('p');
        descEl.className='service-card-desc';
        descEl.textContent=item.description;

        card.appendChild(head);
        card.appendChild(descEl);
        servicesGridEl.appendChild(card);
      });

      var activeServiceCard=null;
      var serviceTapTimer=0;
      var serviceTapStart=null;
      var clearServiceTap=function(immediate){
        if(serviceTapTimer){clearTimeout(serviceTapTimer);serviceTapTimer=0;}
        var el=activeServiceCard;
        activeServiceCard=null;
        if(!el){return;}
        if(immediate){
          el.classList.remove('is-tapped');
        }else{
          serviceTapTimer=setTimeout(function(){
            serviceTapTimer=0;
            el.classList.remove('is-tapped');
          },220);
        }
      };
      servicesGridEl.addEventListener('pointerdown',function(e){
        if(e.pointerType==='mouse'&&!(window.matchMedia&&window.matchMedia('(hover: none)').matches)){return;}
        var card=e.target&&e.target.closest?e.target.closest('.service-card'):null;
        if(!card){return;}
        clearServiceTap(true);
        serviceTapStart={x:e.clientX,y:e.clientY,id:e.pointerId};
        activeServiceCard=card;
        card.classList.add('is-tapped');
      });
      servicesGridEl.addEventListener('pointermove',function(e){
        if(!serviceTapStart||serviceTapStart.id!==e.pointerId){return;}
        if(Math.hypot(e.clientX-serviceTapStart.x,e.clientY-serviceTapStart.y)>10){
          serviceTapStart=null;
          clearServiceTap(true);
        }
      });
      servicesGridEl.addEventListener('pointerup',function(){
        serviceTapStart=null;
        clearServiceTap(false);
      });
      servicesGridEl.addEventListener('pointercancel',function(){
        serviceTapStart=null;
        clearServiceTap(true);
      });
    }
    if('IntersectionObserver' in window){
      workSection.setAttribute('data-in-view','false');
      var workLoopObs=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.target===workSection){
            workSection.setAttribute('data-in-view',entry.isIntersecting?'true':'false');
          }
        });
      },{threshold:0.05});
      workLoopObs.observe(workSection);
    }else{
      workSection.setAttribute('data-in-view','true');
    }
    if(!motionQuery.matches&&'IntersectionObserver' in window){
      workSection.setAttribute('data-reveal','pending');
      var workObs=new IntersectionObserver(function(entries){
        if(entries.some(function(entry){return entry.isIntersecting;})){
          workSection.setAttribute('data-reveal','visible');
          workObs.disconnect();
        }
      },{threshold:0.15});
      workObs.observe(workSection);
      if(motionQuery.addEventListener){
        motionQuery.addEventListener('change',function(){
          if(motionQuery.matches){
            workSection.setAttribute('data-reveal','visible');
            workObs.disconnect();
          }
        });
      }
    }else{
      workSection.setAttribute('data-reveal','visible');
    }
  }

  var projectsSection=document.getElementById('projects');
  var projectsGrid=document.getElementById('projects-grid');
  var projectCardNodes=[];
  var PROJECT_LIVE_SVG='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
  var PROJECT_CODE_SVG='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"/></svg>';

  function closeProjectCards(exceptCard){
    projectCardNodes.forEach(function(node){
      if(node.card!==exceptCard&&node.card.classList.contains('is-open')){
        node.card.classList.remove('is-open');
      }
    });
  }
  if(projectsSection&&projectsGrid){
    var touchHoverQuery=window.matchMedia('(hover: none)');

    projectsGrid.textContent='';
    PROJECTS_DATA.forEach(function(item,idx){
      var titleText=item.title||'';
      var card=document.createElement('article');
      card.className='project-card';
      card.tabIndex=0;
      card.style.setProperty('--i',String(idx));

      var img=document.createElement('img');
      img.className='project-img';
      img.src=item.image||'';
      img.alt=titleText;
      img.loading='lazy';
      card.appendChild(img);

      if(item.badge){
        var badgeEl=document.createElement('span');
        badgeEl.className='project-badge';
        badgeEl.textContent=item.badge;
        card.appendChild(badgeEl);
      }

      var mobileBar=document.createElement('div');
      mobileBar.className='project-mobile-bar';
      mobileBar.setAttribute('aria-hidden','true');
      var mobileTitle=document.createElement('span');
      mobileTitle.className='project-mobile-title';
      mobileTitle.textContent=titleText;
      mobileBar.appendChild(mobileTitle);
      card.appendChild(mobileBar);

      var overlay=document.createElement('div');
      overlay.className='project-overlay';
      var itemIdx=0;

      var titleEl=document.createElement('h3');
      titleEl.className='project-title';
      titleEl.style.setProperty('--item-i',String(itemIdx++));
      titleEl.textContent=titleText;
      overlay.appendChild(titleEl);

      if(item.category){
        var catEl=document.createElement('span');
        catEl.className='project-cat';
        catEl.style.setProperty('--item-i',String(itemIdx++));
        catEl.textContent=item.category;
        overlay.appendChild(catEl);
      }

      if(item.description){
        var descEl=document.createElement('p');
        descEl.className='project-desc';
        descEl.style.setProperty('--item-i',String(itemIdx++));
        descEl.textContent=item.description;
        overlay.appendChild(descEl);
      }

      if(item.tags&&item.tags.length){
        var tagsWrap=document.createElement('div');
        tagsWrap.className='project-tags';
        tagsWrap.style.setProperty('--item-i',String(itemIdx++));
        item.tags.forEach(function(tag){
          var t=document.createElement('span');
          t.textContent=tag;
          tagsWrap.appendChild(t);
        });
        overlay.appendChild(tagsWrap);
      }

      var githubUrl=item.github||'';
      if(item.liveUrl||githubUrl){
        var actions=document.createElement('div');
        actions.className='project-actions';
        actions.style.setProperty('--item-i',String(itemIdx++));
        if(item.liveUrl){
          var liveBtn=document.createElement('a');
          liveBtn.className='project-action-btn';
          liveBtn.href=item.liveUrl;
          liveBtn.target='_blank';
          liveBtn.rel='noopener noreferrer';
          liveBtn.setAttribute('aria-label','View live: '+titleText);
          liveBtn.title='View live';
          liveBtn.innerHTML=PROJECT_LIVE_SVG;
          liveBtn.addEventListener('click',function(e){e.stopPropagation();});
          actions.appendChild(liveBtn);
        }
        if(githubUrl){
          var codeBtn=document.createElement('a');
          codeBtn.className='project-action-btn project-github-btn';
          codeBtn.href=githubUrl;
          codeBtn.target='_blank';
          codeBtn.rel='noopener noreferrer';
          codeBtn.setAttribute('aria-label','View '+titleText+' on GitHub');
          codeBtn.title='View '+titleText+' on GitHub';
          codeBtn.innerHTML=PROJECT_CODE_SVG;
          var codeBtnText=document.createElement('span');
          codeBtnText.textContent='GitHub';
          codeBtn.appendChild(codeBtnText);
          codeBtn.addEventListener('click',function(e){e.stopPropagation();});
          actions.appendChild(codeBtn);
        }
        overlay.appendChild(actions);
      }

      card.appendChild(overlay);
      var targetUrl=githubUrl||item.liveUrl;
      card.addEventListener('click',function(e){
        if(e.target&&e.target.closest&&e.target.closest('.project-action-btn')){return;}
        if(!touchHoverQuery.matches){
          if(targetUrl){window.open(targetUrl,'_blank','noopener,noreferrer');}
          return;
        }
        var wasOpen=card.classList.contains('is-open');
        closeProjectCards(wasOpen?null:card);
        if(wasOpen){
          if(targetUrl){
            window.open(targetUrl,'_blank','noopener,noreferrer');
          }else{
            card.classList.remove('is-open');
            if(document.activeElement===card){card.blur();}
          }
        }else{
          card.classList.add('is-open');
        }
      });
      card.addEventListener('keydown',function(e){
        if(e.target!==card){return;}
        if(e.key==='Enter'||e.key===' '){
          e.preventDefault();
          var wasOpen=card.classList.contains('is-open');
          if(wasOpen&&targetUrl){
            window.open(targetUrl,'_blank','noopener,noreferrer');
            return;
          }
          closeProjectCards(wasOpen?null:card);
          card.classList.toggle('is-open',!wasOpen);
        }else if(e.key==='Escape'){
          closeProjectCards(null);
        }
      });

      projectCardNodes.push({card:card});
    });

    var projPhoneMq=window.matchMedia('(max-width:620px)');
    var projTabletMq=window.matchMedia('(max-width:960px)');
    var projRows=[];
    var projRowTops=[];
    var projCurrentCols=0;
    var projRafId=0;

    function getProjectCols(){
      if(projPhoneMq.matches)return 1;
      if(projTabletMq.matches)return 2;
      return 3;
    }

    function measureProjectRowTops(){
      projRowTops=projRows.map(function(entry){
        var parsed=parseFloat(getComputedStyle(entry.el).top);
        return Number.isFinite(parsed)?parsed:90;
      });
    }

    function resetProjectStackStyles(){
      projRows.forEach(function(entry){
        if(entry.scale!=='1'){
          entry.scale='1';
          entry.el.style.setProperty('--stack-scale','1');
        }
        if(entry.dim!=='0'){
          entry.dim='0';
          entry.el.style.setProperty('--stack-dim','0');
        }
      });
    }

    function updateProjectStack(){
      projRafId=0;
      if(!projRows.length)return;
      if(motionQuery.matches){
        resetProjectStackStyles();
        return;
      }
      var rects=projRows.map(function(entry){
        return entry.el.getBoundingClientRect();
      });
      var pairProgress=[];
      for(var i=0;i<rects.length-1;i++){
        var curr=rects[i];
        var next=rects[i+1];
        var topI=projRowTops[i];
        var topJ=projRowTops[i+1];
        var denom=Math.max(1,(topI+curr.height)-topJ);
        var raw=(curr.bottom-next.top)/denom;
        pairProgress.push(Math.max(0,Math.min(1,raw)));
      }
      for(var r=0;r<projRows.length;r++){
        var entry=projRows[r];
        var pNext=r<pairProgress.length?pairProgress[r]:0;
        var extraDepth=0;
        for(var k=r+1;k<pairProgress.length;k++){
          extraDepth+=pairProgress[k];
        }
        var scaleNum=pNext<=0?1:Math.max(0.86,1-(pNext*0.055+extraDepth*0.022));
        var dimNum=pNext<=0?0:Math.min(0.66,pNext*0.44+extraDepth*0.08);
        var scaleStr=scaleNum===1?'1':scaleNum.toFixed(4);
        var dimStr=dimNum===0?'0':dimNum.toFixed(3);
        if(entry.scale!==scaleStr){
          entry.scale=scaleStr;
          entry.el.style.setProperty('--stack-scale',scaleStr);
        }
        if(entry.dim!==dimStr){
          entry.dim=dimStr;
          entry.el.style.setProperty('--stack-dim',dimStr);
        }
      }
    }

    function scheduleProjectStack(){
      if(projRafId)return;
      projRafId=window.requestAnimationFrame(updateProjectStack);
    }

    function layoutProjectRows(force){
      var cols=getProjectCols();
      if(!force&&cols===projCurrentCols&&projRows.length){
        measureProjectRowTops();
        scheduleProjectStack();
        return;
      }
      projCurrentCols=cols;
      var frag=document.createDocumentFragment();
      projRows=[];
      for(var i=0;i<projectCardNodes.length;i+=cols){
        var rowEl=document.createElement('div');
        rowEl.className='projects-row';
        var rowIdx=projRows.length;
        rowEl.style.setProperty('--row-i',String(rowIdx));
        for(var j=i;j<i+cols&&j<projectCardNodes.length;j++){
          rowEl.appendChild(projectCardNodes[j].card);
        }
        frag.appendChild(rowEl);
        projRows.push({el:rowEl,scale:'1',dim:'0'});
      }
      projectsGrid.textContent='';
      projectsGrid.appendChild(frag);
      measureProjectRowTops();
      updateProjectStack();
    }

    layoutProjectRows(true);

    if(projectCardNodes.length){
      document.addEventListener('click',function(e){
        if(!projectsGrid.contains(e.target)){closeProjectCards(null);}
      });
      document.addEventListener('keydown',function(e){
        if(e.key==='Escape'){closeProjectCards(null);}
      });
      window.addEventListener('scroll',scheduleProjectStack,{passive:true});
      window.addEventListener('resize',function(){
        layoutProjectRows(false);
      },{passive:true});
      if(motionQuery.addEventListener){
        motionQuery.addEventListener('change',function(){
          if(motionQuery.matches){
            if(projRafId){
              window.cancelAnimationFrame(projRafId);
              projRafId=0;
            }
            resetProjectStackStyles();
          }else{
            measureProjectRowTops();
            scheduleProjectStack();
          }
        });
      }
    }
  }

  var certSection=document.getElementById('certifications');
  if(certSection){
    var certTrack=document.getElementById('cert-track');
    if(certTrack&&CERTIFICATIONS_DATA.length){
      certTrack.textContent='';
      for(var copyIdx=0;copyIdx<2;copyIdx++){
        var ul=document.createElement('ul');
        ul.className='cert-group';
        if(copyIdx===1){ul.setAttribute('aria-hidden','true');}
        CERTIFICATIONS_DATA.forEach(function(item){
          var li=document.createElement('li');
          li.className='cert-card';

          var meta=document.createElement('div');
          meta.className='cert-meta';

          var provEl=document.createElement('span');
          provEl.className='cert-provider';
          provEl.textContent=item.provider;

          var courseEl=document.createElement('h3');
          courseEl.className='cert-course';
          courseEl.textContent=item.course;

          meta.appendChild(provEl);
          meta.appendChild(courseEl);
          li.appendChild(meta);
          ul.appendChild(li);
        });
        certTrack.appendChild(ul);
      }
    }
  }

  var testimonialsSection=document.getElementById('testimonials');
  var testimonialDots=[];
  if(testimonialsSection){
    var testimonialsShell=testimonialsSection.querySelector('.testimonials-shell');
    var testHeadingEl=document.getElementById('testimonials-heading');
    var testSliderEl=document.getElementById('testimonial-slider');
    var sliderStack=document.getElementById('slider-stack');
    var sliderDots=document.getElementById('slider-dots');
    var sliderStatus=document.getElementById('slider-status');
    var prevTestBtn=document.getElementById('test-prev');
    var nextTestBtn=document.getElementById('test-next');
    var activeSlide=0;
    var SWIPE_THRESHOLD=45;
    var cardEls=[];

    if(testHeadingEl){
      var rawTestHeading=(testHeadingEl.textContent||'Testimonials').trim();
      testHeadingEl.textContent='';
      Array.prototype.forEach.call(rawTestHeading,function(ch,cIdx){
        var chSpan=document.createElement('span');
        chSpan.className='test-letter';
        chSpan.style.setProperty('--c',String(cIdx));
        chSpan.textContent=ch===' '?'\u00A0':ch;
        testHeadingEl.appendChild(chSpan);
      });
    }

    var buildQuoteWords=function(bq,text){
      bq.textContent='';
      var words=('“'+text+'”').trim().split(/\s+/);
      var stepMs=Math.min(24,Math.max(12,Math.round(720/Math.max(1,words.length))));
      bq.style.setProperty('--qw-step',stepMs+'ms');
      words.forEach(function(w,wIdx){
        if(wIdx>0){bq.appendChild(document.createTextNode(' '));}
        var ws=document.createElement('span');
        ws.className='quote-word';
        ws.style.setProperty('--qw',String(wIdx));
        ws.textContent=w;
        bq.appendChild(ws);
      });
      return ((words.length*stepMs+100)/1000).toFixed(2)+'s';
    };

    var updateSlider=function(){
      var n=cardEls.length;
      if(!n){return;}
      cardEls.forEach(function(fig,idx){
        var pos=(idx-activeSlide+n)%n;
        var isFront=pos===0;
        fig.setAttribute('data-stack-pos',String(pos));
        fig.setAttribute('aria-hidden',isFront?'false':'true');
        fig.tabIndex=isFront?0:-1;
        if(!isFront){
          fig.classList.remove('is-dragging');
          fig.classList.remove('is-word-reset');
          fig.style.removeProperty('--drag-x');
          fig.style.removeProperty('--drag-rot');
        }
      });
      testimonialDots.forEach(function(dot,idx){
        var active=idx===activeSlide;
        dot.classList.toggle('is-active',active);
        dot.setAttribute('aria-pressed',active?'true':'false');
      });
      if(sliderStatus){sliderStatus.textContent=(activeSlide+1)+' / '+n;}
    };

    var goSlide=function(next){
      var n=cardEls.length;
      if(!n){return;}
      var target=((next%n)+n)%n;
      if(target===activeSlide){return;}
      activeSlide=target;
      if(testSliderEl){testSliderEl.classList.add('is-slide-replay');}
      updateSlider();
      var frontCard=cardEls[activeSlide];
      if(frontCard&&!motionQuery.matches){
        frontCard.classList.add('is-word-reset');
        void frontCard.offsetWidth;
        requestAnimationFrame(function(){
          frontCard.classList.remove('is-word-reset');
        });
      }
    };

    if(sliderStack&&TESTIMONIALS_DATA.length){
      sliderStack.textContent='';
      if(sliderDots){sliderDots.textContent='';}
      TESTIMONIALS_DATA.forEach(function(item,idx){
        var figure=document.createElement('figure');
        figure.className='quote-card';
        figure.setAttribute('data-stack-pos',String(idx));
        figure.setAttribute('aria-hidden',idx===0?'false':'true');
        figure.tabIndex=idx===0?0:-1;

        var bq=document.createElement('blockquote');
        var metaDelay=buildQuoteWords(bq,item.quote);
        figure.style.setProperty('--meta-delay',metaDelay);

        var cap=document.createElement('figcaption');
        var authorEl=document.createElement('span');
        authorEl.className='quote-author';
        authorEl.textContent=item.name;

        var roleEl=document.createElement('span');
        roleEl.className='quote-role';
        roleEl.textContent=item.role;

        cap.appendChild(authorEl);
        cap.appendChild(roleEl);

        figure.appendChild(bq);
        figure.appendChild(cap);
        figure.addEventListener('click',function(){
          if(figure.getAttribute('data-stack-pos')!=='0'){goSlide(idx);}
        });
        sliderStack.appendChild(figure);
        cardEls.push(figure);

        if(sliderDots){
          var dot=document.createElement('button');
          dot.className='slider-dot'+(idx===0?' is-active':'');
          dot.type='button';
          dot.style.setProperty('--dot-i',String(idx));
          dot.setAttribute('aria-pressed',idx===0?'true':'false');
          dot.setAttribute('aria-label','Testimonial '+(idx+1));
          dot.addEventListener('click',function(){goSlide(idx);});
          sliderDots.appendChild(dot);
          testimonialDots.push(dot);
        }
      });

      var dragStart=null;
      var dragging=false;
      var onSwipeFinish=function(e){
        if(!dragStart||dragStart.pointerId!==e.pointerId){return;}
        var dx=e.clientX-dragStart.x;
        var wasDragging=dragging;
        var frontCard=cardEls[activeSlide];
        dragStart=null;
        dragging=false;
        if(frontCard){
          frontCard.classList.remove('is-dragging');
          frontCard.style.removeProperty('--drag-x');
          frontCard.style.removeProperty('--drag-rot');
        }
        if(sliderStack.releasePointerCapture){
          try{if(sliderStack.hasPointerCapture(e.pointerId)){sliderStack.releasePointerCapture(e.pointerId);}}catch(err){}
        }
        if(wasDragging){
          if(dx<=-SWIPE_THRESHOLD){goSlide(activeSlide+1);}
          else if(dx>=SWIPE_THRESHOLD){goSlide(activeSlide-1);}
        }
      };

      sliderStack.addEventListener('pointerdown',function(e){
        if(e.pointerType==='mouse'&&e.button!==0){return;}
        dragStart={x:e.clientX,y:e.clientY,pointerId:e.pointerId};
        dragging=false;
      });
      sliderStack.addEventListener('pointermove',function(e){
        if(!dragStart||dragStart.pointerId!==e.pointerId){return;}
        var dx=e.clientX-dragStart.x;
        var dy=e.clientY-dragStart.y;
        if(!dragging){
          if(Math.abs(dx)<8){return;}
          if(Math.abs(dy)>Math.abs(dx)){dragStart=null;return;}
          dragging=true;
          if(sliderStack.setPointerCapture){
            try{sliderStack.setPointerCapture(e.pointerId);}catch(err){}
          }
        }
        var clamped=Math.max(-140,Math.min(140,dx));
        var frontCard=cardEls[activeSlide];
        if(frontCard){
          frontCard.classList.add('is-dragging');
          frontCard.style.setProperty('--drag-x',clamped+'px');
          frontCard.style.setProperty('--drag-rot',(clamped*0.025).toFixed(2)+'deg');
        }
      });
      sliderStack.addEventListener('pointerup',onSwipeFinish);
      sliderStack.addEventListener('pointercancel',onSwipeFinish);
      sliderStack.addEventListener('lostpointercapture',onSwipeFinish);
      updateSlider();
    }

    if(prevTestBtn){prevTestBtn.addEventListener('click',function(){goSlide(activeSlide-1);});}
    if(nextTestBtn){nextTestBtn.addEventListener('click',function(){goSlide(activeSlide+1);});}
    if(testimonialsShell){
      testimonialsShell.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'){e.preventDefault();goSlide(activeSlide+1);}
        else if(e.key==='ArrowLeft'){e.preventDefault();goSlide(activeSlide-1);}
      });
    }

    if(!motionQuery.matches&&'IntersectionObserver' in window){
      testimonialsSection.setAttribute('data-reveal','pending');
      var testObs=new IntersectionObserver(function(entries){
        if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.2;})){
          testimonialsSection.setAttribute('data-reveal','visible');
          testObs.disconnect();
        }
      },{threshold:[0,0.2]});
      testObs.observe(testimonialsSection);
      if(motionQuery.addEventListener){
        motionQuery.addEventListener('change',function(){
          if(motionQuery.matches){
            testimonialsSection.setAttribute('data-reveal','visible');
            testObs.disconnect();
          }
        });
      }
    }else{
      testimonialsSection.setAttribute('data-reveal','visible');
    }
  }

  var contactSection=document.getElementById('contact');
  if(contactSection){
    var contactInfoEl=contactSection.querySelector('.contact-info');
    var contactFormEl=document.getElementById('contact-form');
    var contactHeadingEl=contactInfoEl?contactInfoEl.querySelector('h2'):null;
    if(contactHeadingEl&&!contactHeadingEl.querySelector('.contact-word')){
      var headingWords=(contactHeadingEl.textContent||'').trim().split(/\s+/).filter(Boolean);
      if(headingWords.length){
        contactHeadingEl.textContent='';
        headingWords.forEach(function(word,idx){
          if(idx>0){contactHeadingEl.appendChild(document.createTextNode(' '));}
          var mask=document.createElement('span');
          mask.className='contact-word-mask';
          var span=document.createElement('span');
          span.className='contact-word';
          span.style.setProperty('--w',String(idx));
          span.textContent=word;
          mask.appendChild(span);
          contactHeadingEl.appendChild(mask);
        });
      }
    }

    var contactPhoneQuery=window.matchMedia('(max-width:860px)');
    var contactObserver=null;
    var infoRevealed=false;
    var formRevealed=false;
    var setContactInfoState=function(state){
      if(state==='visible'){infoRevealed=true;}
      if(contactInfoEl){contactInfoEl.setAttribute('data-info-reveal',state);}
    };
    var setContactFormState=function(state){
      if(state==='visible'){formRevealed=true;}
      if(contactFormEl){contactFormEl.setAttribute('data-form-reveal',state);}
    };
    var initContactObserver=function(){
      if(contactObserver){contactObserver.disconnect();contactObserver=null;}
      if((infoRevealed&&formRevealed)||motionQuery.matches||!('IntersectionObserver' in window)){
        setContactInfoState('visible');
        setContactFormState('visible');
        return;
      }
      if(contactPhoneQuery.matches){
        contactObserver=new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if(entry.isIntersecting&&entry.intersectionRatio>=0.2){
              if(entry.target===contactInfoEl){setContactInfoState('visible');}
              else if(entry.target===contactFormEl){setContactFormState('visible');}
              if(contactObserver){contactObserver.unobserve(entry.target);}
            }
          });
          if(infoRevealed&&formRevealed&&contactObserver){
            contactObserver.disconnect();
            contactObserver=null;
          }
        },{threshold:[0,0.2]});
        if(contactInfoEl&&!infoRevealed){contactObserver.observe(contactInfoEl);}
        if(contactFormEl&&!formRevealed){contactObserver.observe(contactFormEl);}
      }else{
        contactObserver=new IntersectionObserver(function(entries){
          if(entries.some(function(entry){return entry.isIntersecting&&entry.intersectionRatio>=0.2;})){
            setContactInfoState('visible');
            setContactFormState('visible');
            if(contactObserver){
              contactObserver.disconnect();
              contactObserver=null;
            }
          }
        },{threshold:[0,0.2]});
        contactObserver.observe(contactSection);
      }
    };

    if(motionQuery.matches||!('IntersectionObserver' in window)){
      setContactInfoState('visible');
      setContactFormState('visible');
    }else{
      setContactInfoState('pending');
      setContactFormState('pending');
      if(root.hasAttribute('data-intro')){
        window.addEventListener('intro:done',initContactObserver,{once:true});
      }else{
        initContactObserver();
      }
      if(contactPhoneQuery.addEventListener){contactPhoneQuery.addEventListener('change',initContactObserver);}
      if(motionQuery.addEventListener){motionQuery.addEventListener('change',initContactObserver);}
    }
  }

  var CONTACT_MESSAGES={
    submit:'Send message',
    sending:'Sending...',
    errName:'Please enter your name (at least 2 characters).',
    errEmail:'Please enter a valid email address.',
    errMessage:'Please enter a message (at least 10 characters).',
    errForm:'Please fix the highlighted fields before sending.',
    success:'Thanks! Your message has been sent.',
    errSend:'Something went wrong. Please try again or email me at yonaszerfu5@gmail.com'
  };

  var contactForm=document.getElementById('contact-form');
  var validateContactForm=null;
  if(contactForm){
    var nameInput=document.getElementById('cf-name');
    var emailInput=document.getElementById('cf-email');
    var msgInput=document.getElementById('cf-message');
    var nameErr=document.getElementById('cf-name-error');
    var emailErr=document.getElementById('cf-email-error');
    var msgErr=document.getElementById('cf-message-error');
    var formStatus=document.getElementById('form-status');
    var submitBtn=contactForm.querySelector('.submit-btn');

    var setErr=function(input,errEl,msg){
      errEl.textContent=msg;
      if(msg){input.setAttribute('aria-invalid','true');}
      else{input.removeAttribute('aria-invalid');}
    };

    validateContactForm=function(){
      var ok=true;
      if(nameInput.value.trim().length<2){
        setErr(nameInput,nameErr,CONTACT_MESSAGES.errName);ok=false;
      }else{setErr(nameInput,nameErr,'');}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim())){
        setErr(emailInput,emailErr,CONTACT_MESSAGES.errEmail);ok=false;
      }else{setErr(emailInput,emailErr,'');}
      if(msgInput.value.trim().length<10){
        setErr(msgInput,msgErr,CONTACT_MESSAGES.errMessage);ok=false;
      }else{setErr(msgInput,msgErr,'');}
      return ok;
    };

    [nameInput,emailInput,msgInput].forEach(function(field){
      field.addEventListener('input',function(){
        if(field.getAttribute('aria-invalid')==='true'){validateContactForm();}
      });
    });

    contactForm.addEventListener('submit',function(e){
      e.preventDefault();
      if(!validateContactForm()){
        formStatus.setAttribute('data-state','error');
        formStatus.textContent=CONTACT_MESSAGES.errForm;
        return;
      }
      var action=contactForm.getAttribute('action')||'https://formspree.io/f/myejzwdg';
      submitBtn.disabled=true;
      submitBtn.textContent=CONTACT_MESSAGES.sending;
      formStatus.removeAttribute('data-state');
      formStatus.textContent='';

      fetch(action,{
        method:'POST',
        headers:{'Accept':'application/json'},
        body:new FormData(contactForm)
      }).then(function(res){
        if(!res.ok){throw new Error('Request failed');}
        contactForm.reset();
        setErr(nameInput,nameErr,'');
        setErr(emailInput,emailErr,'');
        setErr(msgInput,msgErr,'');
        formStatus.setAttribute('data-state','success');
        formStatus.textContent=CONTACT_MESSAGES.success;
      }).catch(function(){
        formStatus.setAttribute('data-state','error');
        formStatus.textContent=CONTACT_MESSAGES.errSend;
      }).finally(function(){
        submitBtn.disabled=false;
        submitBtn.innerHTML='<span>'+CONTACT_MESSAGES.submit+'</span> <span class="btn-arrow" aria-hidden="true">→</span>';
      });
    });
  }

  var siteHeader=document.getElementById('site-header');
  var menuToggle=document.getElementById('menu-toggle');
  var primaryNav=document.getElementById('primary-nav');
  var menuOverlay=document.getElementById('menu-overlay');
  if(!menuOverlay&&siteHeader&&siteHeader.parentNode){
    menuOverlay=document.createElement('div');
    menuOverlay.id='menu-overlay';
    menuOverlay.className='menu-overlay';
    menuOverlay.setAttribute('aria-hidden','true');
    siteHeader.parentNode.insertBefore(menuOverlay,siteHeader.nextSibling);
  }
  var menuOpen=false;
  var menuFocusTimer=0;
  var prevBodyOverflow='';
  var prevBodyPaddingRight='';
  var menuNavLinks=primaryNav?Array.prototype.slice.call(primaryNav.querySelectorAll('a[data-section]')):[];
  var lastMenuLink=menuNavLinks.length?menuNavLinks[menuNavLinks.length-1]:null;
  var reducedMotionQuery=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;

  if(lastMenuLink){
    lastMenuLink.addEventListener('transitionend',function(e){
      if(e.target===lastMenuLink&&e.propertyName==='opacity'&&menuOpen&&siteHeader){
        siteHeader.classList.add('menu-links-ready');
      }
    });
  }

  var setMenuOpen=function(open,restoreFocus){
    if(!siteHeader||!menuToggle){return;}
    var nextOpen=Boolean(open);
    if(nextOpen===menuOpen){return;}
    if(menuFocusTimer){clearTimeout(menuFocusTimer);menuFocusTimer=0;}
    menuOpen=nextOpen;
    siteHeader.classList.toggle('menu-open',menuOpen);
    if(!menuOpen){
      siteHeader.classList.remove('menu-links-ready');
    }else if(reducedMotionQuery&&reducedMotionQuery.matches){
      siteHeader.classList.add('menu-links-ready');
    }
    siteHeader.setAttribute('data-menu',menuOpen?'open':'closed');
    root.classList.toggle('is-menu-open',menuOpen);
    menuToggle.setAttribute('aria-expanded',menuOpen?'true':'false');
    menuToggle.setAttribute('aria-label',menuOpen?'Close menu':'Open menu');

    if(menuOpen){
      prevBodyOverflow=document.body.style.overflow;
      prevBodyPaddingRight=document.body.style.paddingRight;
      var scrollbarWidth=window.innerWidth-document.documentElement.clientWidth;
      if(scrollbarWidth>0){
        var computedPadRight=parseFloat(window.getComputedStyle(document.body).paddingRight)||0;
        document.body.style.paddingRight=(computedPadRight+scrollbarWidth)+'px';
      }
      document.body.style.overflow='hidden';
      if(primaryNav){
        menuFocusTimer=setTimeout(function(){
          menuFocusTimer=0;
          if(!menuOpen){return;}
          try{primaryNav.focus({preventScroll:true});}catch(e){primaryNav.focus();}
        },10);
      }
    }else{
      document.body.style.overflow=prevBodyOverflow;
      document.body.style.paddingRight=prevBodyPaddingRight;
      if(restoreFocus){
        try{menuToggle.focus({preventScroll:true});}catch(e){menuToggle.focus();}
      }
    }
  };

  if(menuToggle&&siteHeader&&primaryNav){
    menuToggle.addEventListener('click',function(){
      setMenuOpen(!menuOpen,true);
    });
    primaryNav.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click',function(){
        if(menuOpen){setMenuOpen(false,false);}
      });
    });
    if(menuOverlay){
      menuOverlay.addEventListener('click',function(e){
        e.preventDefault();
        e.stopPropagation();
        if(menuOpen){setMenuOpen(false,true);}
      });
    }
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&menuOpen){setMenuOpen(false,true);}
    });
    document.addEventListener('click',function(e){
      if(!menuOpen){return;}
      if(primaryNav.contains(e.target)||menuToggle.contains(e.target)||(menuOverlay&&menuOverlay.contains(e.target))){return;}
      var logoLink=e.target.closest?e.target.closest('a.logo'):null;
      setMenuOpen(false,!logoLink);
    });
    var navMoreEl=document.getElementById('nav-more');
    var navMoreBtn=document.getElementById('nav-more-toggle');
    var navMoreMenu=document.getElementById('nav-more-menu');
    var moreOpen=false;
    var moreAutoCloseTimer=0;
    var clearMoreAutoClose=function(){
      if(moreAutoCloseTimer){
        window.clearTimeout(moreAutoCloseTimer);
        moreAutoCloseTimer=0;
      }
    };
    var setMoreOpen=function(open,restoreFocus){
      if(!navMoreEl||!navMoreBtn){return;}
      var nextOpen=Boolean(open);
      if(nextOpen===moreOpen){return;}
      moreOpen=nextOpen;
      clearMoreAutoClose();
      navMoreEl.classList.toggle('is-open',moreOpen);
      navMoreBtn.setAttribute('aria-expanded',moreOpen?'true':'false');
      if(moreOpen){
        moreAutoCloseTimer=window.setTimeout(function(){
          moreAutoCloseTimer=0;
          if(document.activeElement&&navMoreEl.contains(document.activeElement)&&typeof document.activeElement.blur==='function'){
            document.activeElement.blur();
          }
          setMoreOpen(false,false);
        },3000);
      }else if(restoreFocus){
        try{navMoreBtn.focus({preventScroll:true});}catch(e){navMoreBtn.focus();}
      }
    };
    if(navMoreBtn&&navMoreEl){
      navMoreBtn.addEventListener('click',function(e){
        e.stopPropagation();
        setMoreOpen(!moreOpen,false);
      });
      if(navMoreMenu){
        navMoreMenu.querySelectorAll('a[data-section]').forEach(function(link){
          link.addEventListener('click',function(){
            setMoreOpen(false,false);
          });
        });
      }
      document.addEventListener('keydown',function(e){
        if(e.key==='Escape'&&moreOpen){setMoreOpen(false,true);}
      });
      document.addEventListener('click',function(e){
        if(moreOpen&&!navMoreEl.contains(e.target)){setMoreOpen(false,false);}
      });
    }
    var desktopNavQuery=window.matchMedia('(min-width: 900px)');
    var onDesktopNavChange=function(e){
      if(e.matches&&menuOpen){setMenuOpen(false,false);}
      if(!e.matches&&moreOpen){setMoreOpen(false,false);}
    };
    if(desktopNavQuery.addEventListener){
      desktopNavQuery.addEventListener('change',onDesktopNavChange);
    }else if(desktopNavQuery.addListener){
      desktopNavQuery.addListener(onDesktopNavChange);
    }
    window.addEventListener('resize',function(){
      if(menuOpen&&window.innerWidth>=900&&!siteHeader.classList.contains('nav-collapsed')){setMenuOpen(false,false);}
      if(moreOpen&&window.innerWidth<900){setMoreOpen(false,false);}
    },{passive:true});
  }

  var headerNavEl=siteHeader?siteHeader.querySelector('nav'):null;
  var headerLogoEl=siteHeader?siteHeader.querySelector('.logo'):null;
  var headerActionsEl=siteHeader?siteHeader.querySelector('.nav-actions'):null;
  var navMoreWrap=document.getElementById('nav-more');
  var syncNavLayout=function(){
    if(!siteHeader||!primaryNav||!headerNavEl||!headerLogoEl||!headerActionsEl){return;}
    if(window.innerWidth<900){
      siteHeader.classList.remove('nav-collapsed');
      return;
    }
    siteHeader.classList.remove('nav-collapsed');
    var firstLink=primaryNav.querySelector('a[data-section]');
    var lastEl=navMoreWrap||(menuNavLinks.length?menuNavLinks[menuNavLinks.length-1]:null);
    var overflows=primaryNav.scrollWidth>primaryNav.clientWidth+1||headerNavEl.scrollWidth>headerNavEl.clientWidth+1;
    if(!overflows&&firstLink&&lastEl){
      var logoRect=headerLogoEl.getBoundingClientRect();
      var actionsRect=headerActionsEl.getBoundingClientRect();
      var firstRect=firstLink.getBoundingClientRect();
      var lastRect=lastEl.getBoundingClientRect();
      if(firstRect.left<logoRect.right+8||lastRect.right>actionsRect.left-8||firstRect.height>44){
        overflows=true;
      }
    }
    siteHeader.classList.toggle('nav-collapsed',overflows);
    if(overflows&&typeof setMoreOpen==='function'){setMoreOpen(false,false);}
    if(!overflows&&menuOpen){setMenuOpen(false,false);}
  };
  var navLayoutRaf=0;
  var scheduleNavLayout=function(){
    if(!navLayoutRaf){
      navLayoutRaf=window.requestAnimationFrame(function(){
        navLayoutRaf=0;
        syncNavLayout();
      });
    }
  };
  if(siteHeader&&primaryNav){
    syncNavLayout();
    window.addEventListener('resize',scheduleNavLayout,{passive:true});
    if(document.fonts&&document.fonts.ready){
      document.fonts.ready.then(scheduleNavLayout,function(){});
    }
  }

  var navLinks=primaryNav?Array.prototype.slice.call(primaryNav.querySelectorAll('a[data-section]')):[];
  var activeSection='top';
  var NAV_SECTION_ALIAS={university:'education',process:'work'};
  function setActiveNav(id){
    if(!id||!navLinks.length){return;}
    var resolvedId=NAV_SECTION_ALIAS[id]||id;
    if(resolvedId==='projects'){
      var triggerY=window.innerHeight*0.38;
      var certEl=document.getElementById('certifications');
      var testEl=document.getElementById('testimonials');
      if(certEl&&testEl&&certEl.getBoundingClientRect().top<=triggerY&&testEl.getBoundingClientRect().top>triggerY){
        resolvedId='certifications';
      }
    }
    var hasLink=navLinks.some(function(link){return link.getAttribute('data-section')===resolvedId;});
    if(!hasLink){return;}
    activeSection=resolvedId;
    navLinks.forEach(function(link){
      var isMatch=link.getAttribute('data-section')===resolvedId;
      link.classList.toggle('active',isMatch);
      if(isMatch){link.setAttribute('aria-current','true');}
      else{link.removeAttribute('aria-current');}
    });
    if(navMoreBtn){
      var inMore=resolvedId==='projects'||resolvedId==='certifications'||resolvedId==='testimonials'||resolvedId==='contact';
      navMoreBtn.classList.toggle('active',inMore);
    }
  }
  window.__portfolioSyncNav=setActiveNav;
  if(navLinks.length){
    navLinks.forEach(function(link){
      link.addEventListener('click',function(){
        var targetId=link.getAttribute('data-section');
        if(targetId){setActiveNav(targetId);}
      });
    });
  }

  var headerProgress=document.getElementById('header-progress');
  var headerScrollRaf=0;
  var updateHeaderScroll=function(){
    headerScrollRaf=0;
    if(!siteHeader){return;}
    var scrollTop=window.scrollY||window.pageYOffset||document.documentElement.scrollTop||0;
    var scrolled=scrollTop>80;
    siteHeader.classList.toggle('header--scrolled',scrolled);
    root.classList.toggle('is-header-scrolled',scrolled);
    if(headerProgress){
      var maxScroll=document.documentElement.scrollHeight-window.innerHeight;
      var progress=maxScroll>0?Math.min(1,Math.max(0,scrollTop/maxScroll)):0;
      headerProgress.style.transform='scaleX('+progress.toFixed(4)+')';
    }
    var certSec=document.getElementById('certifications');
    var testSec=document.getElementById('testimonials');
    if(certSec&&testSec&&scrollTop>=80){
      var hdrTriggerY=window.innerHeight*0.38;
      var cTop=certSec.getBoundingClientRect().top;
      var tTop=testSec.getBoundingClientRect().top;
      if(cTop<=hdrTriggerY&&tTop>hdrTriggerY){
        setActiveNav('certifications');
      }else if(cTop>hdrTriggerY&&activeSection==='certifications'){
        setActiveNav('projects');
      }
    }
  };
  var scheduleHeaderScroll=function(){
    if(!headerScrollRaf){
      headerScrollRaf=window.requestAnimationFrame(updateHeaderScroll);
    }
  };
  if(siteHeader){
    window.addEventListener('scroll',scheduleHeaderScroll,{passive:true});
    window.addEventListener('resize',scheduleHeaderScroll,{passive:true});
    updateHeaderScroll();
  }

  var backToTopBtn=document.getElementById('back-to-top');
  if(backToTopBtn){
    var backToTopRaf=0;
    var updateBackToTop=function(){
      backToTopRaf=0;
      var scrollTop=window.scrollY||window.pageYOffset||document.documentElement.scrollTop||0;
      var maxScroll=document.documentElement.scrollHeight-window.innerHeight;
      var isAtEnd=maxScroll>40&&scrollTop>=maxScroll-40;
      backToTopBtn.classList.toggle('is-visible',isAtEnd);
      backToTopBtn.setAttribute('aria-hidden',isAtEnd?'false':'true');
      backToTopBtn.tabIndex=isAtEnd?0:-1;
    };
    var scheduleBackToTop=function(){
      if(!backToTopRaf){
        backToTopRaf=window.requestAnimationFrame(updateBackToTop);
      }
    };
    backToTopBtn.addEventListener('click',function(){
      window.scrollTo({top:0,behavior:motionQuery.matches?'auto':'smooth'});
    });
    window.addEventListener('scroll',scheduleBackToTop,{passive:true});
    window.addEventListener('resize',scheduleBackToTop,{passive:true});
    updateBackToTop();
  }

  var heroNameEl=document.getElementById('hero-name');
  var heroIntroTimer=0;
  var heroIntroStarted=false;
  var globalFontsReady=!(document.fonts&&document.fonts.ready);
  if(!globalFontsReady){
    var globalFontFallback=setTimeout(function(){globalFontsReady=true;},1200);
    document.fonts.ready.then(function(){
      clearTimeout(globalFontFallback);
      globalFontsReady=true;
    },function(){
      clearTimeout(globalFontFallback);
      globalFontsReady=true;
    });
  }
  function renderHeroNameLetters(fullName){
    if(!heroNameEl){return;}
    var text=String(fullName||'').trim();
    heroNameEl.setAttribute('aria-label',text);
    heroNameEl.textContent='';
    var chars=Array.from(text);
    var wordWrap=null;
    var letterIdx=0;
    for(var i=0;i<chars.length;i++){
      var ch=chars[i];
      if(ch===' '){
        wordWrap=null;
        var sp=document.createElement('span');
        sp.className='char is-space';
        sp.setAttribute('aria-hidden','true');
        sp.textContent='\u00A0';
        heroNameEl.appendChild(sp);
        heroNameEl.appendChild(document.createElement('wbr'));
      }else{
        if(!wordWrap){
          wordWrap=document.createElement('span');
          wordWrap.className='hero-word';
          wordWrap.setAttribute('aria-hidden','true');
          heroNameEl.appendChild(wordWrap);
        }
        var letter=document.createElement('span');
        letter.className='char';
        letter.setAttribute('aria-hidden','true');
        letter.style.setProperty('--li',String(letterIdx));
        letter.style.setProperty('--i',String(letterIdx));
        letter.textContent=ch;
        wordWrap.appendChild(letter);
        letterIdx++;
      }
    }
  }
  function finishHeroIntroNow(){
    if(heroIntroTimer){clearTimeout(heroIntroTimer);heroIntroTimer=0;}
    root.setAttribute('data-hero-intro','done');
  }
  function startHeroIntro(){
    if(heroIntroStarted){return;}
    heroIntroStarted=true;
    if(motionQuery.matches){
      finishHeroIntroNow();
      return;
    }
    if(root.getAttribute('data-hero-intro')==='done'){return;}
    var heroEl=document.querySelector('.hero');
    if(heroEl){heroEl.classList.add('is-animated');}
    root.setAttribute('data-hero-intro','play');
    if(heroIntroTimer){clearTimeout(heroIntroTimer);}
    heroIntroTimer=setTimeout(finishHeroIntroNow,2600);
  }
  function scheduleHeroIntroAfterReady(){
    var domReady=document.readyState!=='loading';
    var loadReady=document.readyState==='complete';
    var fontsReady=globalFontsReady;
    var launched=false;
    var loadFallback=0;
    var tryLaunch=function(){
      if(launched||!domReady||!fontsReady||!loadReady){return;}
      launched=true;
      if(loadFallback){clearTimeout(loadFallback);loadFallback=0;}
      if(typeof requestAnimationFrame==='function'){
        requestAnimationFrame(startHeroIntro);
      }else{
        startHeroIntro();
      }
    };
    var armLoadFallback=function(){
      if(!loadReady&&domReady&&fontsReady&&!loadFallback){
        loadFallback=setTimeout(function(){
          loadReady=true;
          tryLaunch();
        },250);
      }
    };
    if(!domReady){
      document.addEventListener('DOMContentLoaded',function(){
        domReady=true;
        armLoadFallback();
        tryLaunch();
      },{once:true});
    }
    if(!loadReady){
      window.addEventListener('load',function(){
        loadReady=true;
        tryLaunch();
      },{once:true});
      armLoadFallback();
    }
    if(!fontsReady){
      var fontFallback=setTimeout(function(){
        fontsReady=true;
        armLoadFallback();
        tryLaunch();
      },400);
      document.fonts.ready.then(function(){
        clearTimeout(fontFallback);
        fontsReady=true;
        armLoadFallback();
        tryLaunch();
      },function(){
        clearTimeout(fontFallback);
        fontsReady=true;
        armLoadFallback();
        tryLaunch();
      });
    }
    tryLaunch();
  }
  if(motionQuery.matches){
    finishHeroIntroNow();
  }else if(motionQuery.addEventListener){
    motionQuery.addEventListener('change',function(){
      if(motionQuery.matches){finishHeroIntroNow();}
    });
  }

  var roleEl=document.getElementById('role-wipe');
  var roleList=['UI/UX Designer','Graphic Designer','Web Developer','Full Stack Developer','IT Supporter','Content Creator','Media Manager'];
  var roleIdx=0;
  function setRoleText(text){
    if(!roleEl){return;}
    var value=text||'';
    roleEl.textContent=value;
    roleEl.setAttribute('data-text',value);
  }
  function setRoleList(newRoles){
    if(!roleEl){return;}
    if(newRoles&&newRoles.length){roleList=newRoles;}
    roleIdx=0;
    setRoleText(roleList[0]||'');
  }
  if(roleEl){
    roleEl.addEventListener('animationiteration',function(e){
      if(e.animationName&&e.animationName!=='roleWipe'){return;}
      if(!roleList.length){return;}
      roleIdx=(roleIdx+1)%roleList.length;
      setRoleText(roleList[roleIdx]);
    });
  }

  var statusWordWrap=document.getElementById('status-word-wrap');
  var statusWordSizer=document.getElementById('status-word-sizer');
  var statusWordEl=document.getElementById('status-word');
  var statusWords=['Collaborate','Design Projects','Freelance Work','New Ideas'];
  var statusIdx=0,statusStayTimer=0,statusSwapTimer=0;
  var STATUS_STAY_MS=1200,STATUS_ANIM_MS=250;

  function syncStatusWidth(text,instant){
    if(!statusWordWrap||!statusWordSizer){return;}
    statusWordSizer.textContent=text||'';
    var nextW=Math.ceil(statusWordSizer.getBoundingClientRect().width);
    if(instant){
      var prevTransition=statusWordWrap.style.transition;
      statusWordWrap.style.transition='none';
      statusWordWrap.style.width=nextW+'px';
      void statusWordWrap.offsetWidth;
      statusWordWrap.style.transition=prevTransition;
    }else{
      statusWordWrap.style.width=nextW+'px';
    }
  }
  function clearStatusTimers(){
    if(statusStayTimer){clearTimeout(statusStayTimer);statusStayTimer=0;}
    if(statusSwapTimer){clearTimeout(statusSwapTimer);statusSwapTimer=0;}
  }
  function scheduleStatusRotate(){
    clearStatusTimers();
    if(!statusWordEl||statusWords.length<2||introActive||document.hidden){return;}
    statusStayTimer=setTimeout(advanceStatusWord,STATUS_STAY_MS);
  }
  function advanceStatusWord(){
    if(!statusWordEl||statusWords.length<2||introActive||document.hidden){return;}
    var nextIdx=(statusIdx+1)%statusWords.length;
    var nextWord=statusWords[nextIdx]||'';
    if(motionQuery.matches){
      statusIdx=nextIdx;
      statusWordEl.classList.remove('is-exiting','is-entering');
      statusWordEl.textContent=nextWord;
      syncStatusWidth(nextWord,true);
      scheduleStatusRotate();
      return;
    }
    statusWordEl.classList.remove('is-entering');
    statusWordEl.classList.add('is-exiting');
    statusSwapTimer=setTimeout(function(){
      statusIdx=nextIdx;
      statusWordEl.textContent=nextWord;
      syncStatusWidth(nextWord,false);
      statusWordEl.classList.remove('is-exiting');
      statusWordEl.classList.add('is-entering');
      void statusWordEl.offsetWidth;
      statusWordEl.classList.remove('is-entering');
      scheduleStatusRotate();
    },STATUS_ANIM_MS);
  }
  function resetStatusBadge(newWords){
    if(!statusWordEl){return;}
    clearStatusTimers();
    if(newWords&&newWords.length){statusWords=newWords;}
    statusIdx=0;
    statusWordEl.classList.remove('is-exiting','is-entering');
    statusWordEl.textContent=statusWords[0]||'';
    syncStatusWidth(statusWords[0]||'',true);
    scheduleStatusRotate();
  }
  if(statusWordEl){
    document.addEventListener('visibilitychange',function(){
      if(document.hidden){
        clearStatusTimers();
        statusWordEl.classList.remove('is-exiting','is-entering');
        syncStatusWidth(statusWords[statusIdx]||'',true);
      }else{
        scheduleStatusRotate();
      }
    });
    window.addEventListener('resize',function(){
      syncStatusWidth(statusWords[statusIdx]||'',true);
    },{passive:true});
    if(document.fonts&&document.fonts.ready){
      document.fonts.ready.then(function(){
        syncStatusWidth(statusWords[statusIdx]||'',true);
      });
    }
    if(motionQuery.addEventListener){
      motionQuery.addEventListener('change',function(){
        statusWordEl.classList.remove('is-exiting','is-entering');
        syncStatusWidth(statusWords[statusIdx]||'',true);
        scheduleStatusRotate();
      });
    }
  }

  renderHeroNameLetters('Yonas Zerfu');
  setRoleList(roleList);
  resetStatusBadge(statusWords);
  if(!introActive){
    if(motionQuery.matches){
      finishHeroIntroNow();
    }else{
      scheduleHeroIntroAfterReady();
    }
  }

  if(introActive){
    var introFill=document.getElementById('intro-fill');
    var introPct=document.getElementById('intro-pct');
    var cfg=window.INTRO_CONFIG||{};
    var reduced=motionQuery.matches;
    var numOpt=function(v,fallback,allowZero){
      var n=Number(v);
      return isFinite(n)&&(allowZero?n>=0:n>0)?n:fallback;
    };
    var introLogoMs=numOpt(cfg.logoInMs,300,false);
    var introDelay=reduced?0:numOpt(cfg.barDelay,250,true);
    var introDuration=reduced?150:numOpt(cfg.duration,900,false);
    var introPause=reduced?0:numOpt(cfg.pauseAtFull,100,true);
    var introContentOutMs=reduced?250:numOpt(cfg.contentOutMs,350,true);
    var introExitMs=reduced?250:numOpt(cfg.exitDuration,600,false);
    var introMinTime=reduced?150:numOpt(cfg.minTime,1300,true);
    var introMaxTime=numOpt(cfg.maxTime,4000,false);
    introLoader.style.setProperty('--intro-logo-ms',introLogoMs+'ms');
    introLoader.style.setProperty('--intro-content-out-ms',introContentOutMs+'ms');
    introLoader.style.setProperty('--intro-exit-ms',introExitMs+'ms');

    var prevHtmlOverflow=root.style.overflow;
    var prevBodyOverflow=document.body?document.body.style.overflow:'';
    var introStart=performance.now();
    var pageLoaded=document.readyState==='complete';
    var introClosing=false;
    var introClosed=false;
    var introRaf=0;
    var introT1=0,introT2=0,introFailsafe=0;

    var onIntroLoad=function(){pageLoaded=true;};
    if(!pageLoaded){
      window.addEventListener('load',onIntroLoad,{once:true});
    }

    var markIntroSeen=function(){
      if(cfg.showOncePerSession!==false){
        try{sessionStorage.setItem('yonka_intro_seen','1');}catch(e){}
      }
    };

    var onIntroTransitionEnd=function(e){
      if(e.target===introLoader&&e.propertyName==='opacity'){
        finishIntro();
      }
    };

    var finishIntro=function(){
      if(introClosed){return;}
      introClosed=true;
      if(introRaf){cancelAnimationFrame(introRaf);introRaf=0;}
      clearTimeout(introT1);clearTimeout(introT2);clearTimeout(introFailsafe);
      window.removeEventListener('load',onIntroLoad);
      document.removeEventListener('visibilitychange',onIntroVisibility);
      if(introLoader){introLoader.removeEventListener('transitionend',onIntroTransitionEnd);}
      markIntroSeen();
      introActive=false;
      if(introLoader){
        introLoader.style.visibility='hidden';
        introLoader.style.pointerEvents='none';
        if(introLoader.parentNode){introLoader.parentNode.removeChild(introLoader);}
      }
      root.removeAttribute('data-intro');
      root.style.overflow=prevHtmlOverflow;
      if(document.body&&!menuOpen){document.body.style.overflow=prevBodyOverflow;}
      var topEl=document.getElementById('top');
      if(topEl){try{topEl.focus({preventScroll:true});}catch(e){topEl.focus();}}
      setRoleList(roleList);
      resetStatusBadge(statusWords);
      scheduleHeroIntroAfterReady();
      window.dispatchEvent(new CustomEvent('intro:done'));
    };

    var onIntroVisibility=function(){
      if(performance.now()-introStart>=introMaxTime){finishIntro();}
    };
    document.addEventListener('visibilitychange',onIntroVisibility);

    var beginIntroLeave=function(){
      if(introClosing||introClosed){return;}
      introClosing=true;
      introLoader.addEventListener('transitionend',onIntroTransitionEnd);
      root.setAttribute('data-intro','leaving');
      introT2=setTimeout(finishIntro,introExitMs+60);
    };

    var setIntroProgress=function(ratio){
      var clamped=Math.max(0,Math.min(1,ratio));
      if(introFill){introFill.style.setProperty('--progress',String(clamped));}
      if(introPct){introPct.textContent=Math.round(clamped*100)+'%';}
    };

    var tickIntro=function(now){
      if(introClosed||introClosing){return;}
      if(now-introStart>=introMaxTime){
        finishIntro();
        return;
      }
      var sinceDelay=now-(introStart+introDelay);
      if(sinceDelay>=0){
        var raw=Math.min(sinceDelay/introDuration,1);
        var eased=1-Math.pow(1-raw,3);
        setIntroProgress(eased);
        if(raw>=1&&(now-introStart)>=introMinTime&&pageLoaded){
          setIntroProgress(1);
          introT1=setTimeout(beginIntroLeave,introPause);
          return;
        }
      }
      introRaf=requestAnimationFrame(tickIntro);
    };

    introFailsafe=setTimeout(finishIntro,introMaxTime);

    setIntroProgress(0);
    introRaf=requestAnimationFrame(tickIntro);
  }
  var setupTitleUnderlines=function(){
    var titleEls=document.querySelectorAll('section > .wrap > h2:not(#about-heading):not(#process-heading):not(#testimonials-heading), .section-heading:not(#about-heading):not(#process-heading):not(#testimonials-heading)');
    if(!titleEls.length){return;}
    if(motionQuery.matches||!('IntersectionObserver' in window)){
      titleEls.forEach(function(el){el.classList.add('is-title-visible');});
      return;
    }
    var titleObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        entry.target.classList.toggle('is-title-visible',entry.isIntersecting);
      });
    },{threshold:0});
    titleEls.forEach(function(el){titleObserver.observe(el);});
  };
  if(root.hasAttribute('data-intro')){
    window.addEventListener('intro:done',setupTitleUnderlines,{once:true});
  }else{
    setupTitleUnderlines();
  }
})();
