/* iCraft Studios — interactions */
(function(){
  "use strict";
  var DATA = (window.SITE_DATA && window.SITE_DATA.categories) || [];
  var bySlug = {};
  DATA.forEach(function(c){ bySlug[c.slug] = c; });

  /* ---------- contact / social links (edit these) ---------- */
  var LINKS = {
    whatsapp:  "https://wa.me/974",
    instagram: "https://www.instagram.com/",
    email:     "mailto:hello@icraftstudios.com",
    portfolio: "gallery.html?cat=portfolio"
  };
  var ICON = {
    whatsapp:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.29-.15-1.7-.84-1.96-.93-.26-.1-.45-.15-.64.15-.19.29-.74.93-.9 1.12-.17.19-.33.22-.62.07-.29-.15-1.22-.45-2.32-1.43-.86-.77-1.44-1.72-1.6-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.48h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.02 2.76 1.17 2.95c.15.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.12.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34z"/><path d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.05-1.32A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .78.8-2.92-.2-.31A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    email:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    portfolio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    top:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };

  function initFloating(){
    // desktop stack: WhatsApp (bottom) + back-to-top (above)
    var fab = document.createElement("div");
    fab.className = "fab";
    fab.innerHTML =
      '<button class="fab__btn fab__top" id="toTop" aria-label="Back to top">'+ICON.top+'</button>'+
      '<a class="fab__btn fab__wa" href="'+LINKS.whatsapp+'" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">'+ICON.whatsapp+'</a>';
    document.body.appendChild(fab);

    var toTop = fab.querySelector("#toTop");
    toTop.addEventListener("click", function(){ window.scrollTo({top:0, behavior:"smooth"}); });
    function onScroll(){ toTop.classList.toggle("show", window.scrollY > 500); }
    onScroll(); window.addEventListener("scroll", onScroll, {passive:true});

    // mobile app bar: WhatsApp · Instagram · Portfolio · Email
    var bar = document.createElement("nav");
    bar.className = "appbar";
    bar.setAttribute("aria-label","Quick actions");
    bar.innerHTML =
      '<a href="'+LINKS.whatsapp+'" target="_blank" rel="noopener">'+ICON.whatsapp+'<span>WhatsApp</span></a>'+
      '<a href="'+LINKS.instagram+'" target="_blank" rel="noopener">'+ICON.instagram+'<span>Instagram</span></a>'+
      '<a href="'+LINKS.portfolio+'">'+ICON.portfolio+'<span>Portfolio</span></a>'+
      '<a href="'+LINKS.email+'">'+ICON.email+'<span>Email</span></a>';
    document.body.appendChild(bar);
  }

  /* ---------- HERO: intro reel + service slideshow ---------- */
  // hero uses only landscape-orientation photos (one per service)
  var HERO = [
    {src:"assets/img/portfolio/portfolio-03.jpg", label:"Portraits"},
    {src:"assets/img/fashion/fashion-05.jpg", label:"Fashion"},
    {src:"assets/img/food/food-04.jpg", label:"Food & Beverage"},
    {src:"assets/img/events/events-03.jpg", label:"Events"},
    {src:"assets/img/headshots/headshots-05.jpg", label:"Headshots"},
    {src:"assets/img/kids-family/kids-family-06.jpg", label:"Kids & Family"},
    {src:"assets/img/nursery-school-photography/nursery-school-photography-03.jpg", label:"Nursery"}
  ];

  function initHero(){
    var hero = document.getElementById("hero");
    if(!hero) return;
    var slidesEl = document.getElementById("heroSlides");
    var introEl  = document.getElementById("heroIntro");
    var reelEl   = document.getElementById("heroReel");
    var rot      = document.getElementById("heroRot");

    // build slideshow layers
    HERO.forEach(function(s,i){
      var d = document.createElement("div");
      d.className = "hero__slide" + (i===0 ? " active" : "");
      var im = new Image(); im.src = s.src; im.alt = s.label;
      d.appendChild(im); slidesEl.appendChild(d);
    });
    var slides = slidesEl.children;
    if(rot) rot.textContent = HERO[0].label;

    function startShow(){
      var i = 0;
      setInterval(function(){
        slides[i].classList.remove("active");
        i = (i+1) % slides.length;
        slides[i].classList.add("active");
        if(rot){
          rot.classList.add("swap");
          setTimeout(function(){ rot.textContent = HERO[i].label; rot.classList.remove("swap"); }, 380);
        }
      }, 4200);
    }

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    var seen = false; try{ seen = sessionStorage.getItem("icraftIntro")==="1"; }catch(e){}

    if(seen || reduce || !reelEl.animate){
      if(introEl) introEl.style.display = "none";
      hero.classList.add("ready");
      startShow();
      return;
    }

    // build the racing reel — duplicated pool, final item = slide 0
    var items = HERO.concat(HERO);
    items.push(HERO[0]);
    var html = "";
    items.forEach(function(p,idx){
      html += '<div class="reel__item'+(idx===items.length-1?" reel__final":"")+'"><img src="'+p.src+'" alt=""></div>';
    });
    reelEl.innerHTML = html;
    var cap = document.createElement("div");
    cap.className = "reel__cap";
    cap.innerHTML = '<span class="eyebrow">iCraft Studios</span><b>'+HERO[0].label+'</b>';
    introEl.appendChild(cap);

    var finished = false;
    function finishIntro(){
      if(finished) return; finished = true;
      introEl.classList.add("done");
      hero.classList.add("ready");
      try{ sessionStorage.setItem("icraftIntro","1"); }catch(e){}
      setTimeout(startShow, 1000);
    }
    function runRace(){
      var finalEl = reelEl.querySelector(".reel__final");
      if(!finalEl){ finishIntro(); return; }
      var shift = window.innerWidth/2 - (finalEl.offsetLeft + finalEl.offsetWidth/2);
      var anim = reelEl.animate(
        [{transform:"translateX(55vw)"},{transform:"translateX("+shift+"px)"}],
        {duration:2300, easing:"cubic-bezier(.12,.72,.18,1)", fill:"forwards"}
      );
      anim.onfinish = function(){
        reelEl.classList.add("settle");
        introEl.classList.add("show-cap");
        setTimeout(finishIntro, 700);
      };
    }
    setTimeout(runRace, 60);
    // safety net: if rAF/WAAPI is throttled (e.g. background tab), force-finish
    setTimeout(finishIntro, 4400);
  }

  /* ---------- NAV ---------- */
  function initNav(){
    var nav = document.querySelector(".nav");
    if(!nav) return;
    var burger = nav.querySelector(".nav__burger");
    var links = nav.querySelector(".nav__links");
    var solidAlways = nav.hasAttribute("data-solid");
    function onScroll(){
      if(solidAlways){ nav.classList.add("solid"); return; }
      nav.classList.toggle("solid", window.scrollY > 60);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    if(burger){
      burger.addEventListener("click", function(){
        var open = links.classList.toggle("show");
        nav.classList.toggle("menu-open", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      links.querySelectorAll("a").forEach(function(a){
        a.addEventListener("click", function(){
          links.classList.remove("show");
          nav.classList.remove("menu-open");
          document.body.style.overflow = "";
        });
      });
    }
  }

  /* ---------- REVEAL ON SCROLL ---------- */
  function initReveal(){
    var els = document.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window)){ els.forEach(function(e){e.classList.add("in");}); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold:.12, rootMargin:"0px 0px -8% 0px"});
    els.forEach(function(e){ io.observe(e); });
  }

  /* ---------- LAZY FADE IMAGES ---------- */
  function fadeImg(img){
    if(img.complete){ img.classList.add("in"); }
    else { img.addEventListener("load", function(){ img.classList.add("in"); }); }
  }

  /* ---------- HOME: build category grids ---------- */
  function card(c){
    return '<a class="card reveal" href="gallery.html?cat='+c.slug+'">'+
      '<img src="'+c.cover+'" alt="'+c.name+'" loading="lazy">'+
      '<div class="card__cap"><h3>'+c.name+'</h3>'+
      '<div class="meta"><span>'+c.count+' Frames</span><span>View &rarr;</span></div></div></a>';
  }
  function buildGrids(){
    document.querySelectorAll("[data-grid]").forEach(function(grid){
      var group = grid.getAttribute("data-grid");
      var only = (grid.getAttribute("data-only")||"").split(",").filter(Boolean);
      var list = DATA.filter(function(c){
        if(only.length) return only.indexOf(c.slug) > -1;
        return c.group === group && c.count > 0;
      });
      if(only.length) list.sort(function(a,b){return only.indexOf(a.slug)-only.indexOf(b.slug);});
      grid.innerHTML = list.map(card).join("");
    });
  }

  /* ---------- GALLERY PAGE ---------- */
  function initGallery(){
    var wrap = document.getElementById("masonry");
    if(!wrap) return;
    var params = new URLSearchParams(location.search);
    var slug = params.get("cat") || "portfolio";
    var cat = bySlug[slug] || DATA[0];

    // header
    var set = function(id,val){ var el=document.getElementById(id); if(el) el.textContent=val; };
    set("galTitle", cat.name);
    set("galDesc", cat.desc);
    set("galCount", cat.count + " Selected Frames");
    document.title = cat.name + " — iCraft Studios";

    // tabs
    var tabs = document.getElementById("catTabs");
    if(tabs){
      var groups = ["featured","photography","design"];
      var ordered = DATA.filter(function(c){return c.group!=="about" && c.count>0;})
        .sort(function(a,b){return groups.indexOf(a.group)-groups.indexOf(b.group);});
      tabs.innerHTML = ordered.map(function(c){
        return '<a href="gallery.html?cat='+c.slug+'"'+(c.slug===slug?' class="active"':'')+'>'+c.name+'</a>';
      }).join("");
    }

    // shots
    wrap.innerHTML = cat.images.map(function(src,i){
      return '<figure class="shot" data-i="'+i+'"><img src="'+src+'" alt="'+cat.name+' '+(i+1)+'" loading="lazy"></figure>';
    }).join("");
    wrap.querySelectorAll("img").forEach(fadeImg);

    initLightbox(wrap, cat.images);
  }

  /* ---------- LIGHTBOX ---------- */
  function initLightbox(wrap, images){
    var lb = document.createElement("div");
    lb.className = "lb";
    lb.innerHTML =
      '<button class="lb__close" aria-label="Close">&times;</button>'+
      '<button class="lb__nav lb__prev" aria-label="Previous">&#8249;</button>'+
      '<button class="lb__nav lb__next" aria-label="Next">&#8250;</button>'+
      '<img alt="">'+
      '<div class="lb__count"></div>';
    document.body.appendChild(lb);
    var img = lb.querySelector("img");
    var count = lb.querySelector(".lb__count");
    var idx = 0;
    function show(i){
      idx = (i + images.length) % images.length;
      img.src = images[idx];
      count.textContent = (idx+1) + " / " + images.length;
    }
    function open(i){ show(i); lb.classList.add("open"); document.body.style.overflow="hidden"; }
    function close(){ lb.classList.remove("open"); document.body.style.overflow=""; }
    wrap.addEventListener("click", function(e){
      var fig = e.target.closest(".shot");
      if(fig) open(parseInt(fig.getAttribute("data-i"),10));
    });
    lb.querySelector(".lb__close").addEventListener("click", close);
    lb.querySelector(".lb__prev").addEventListener("click", function(){ show(idx-1); });
    lb.querySelector(".lb__next").addEventListener("click", function(){ show(idx+1); });
    lb.addEventListener("click", function(e){ if(e.target===lb) close(); });
    document.addEventListener("keydown", function(e){
      if(!lb.classList.contains("open")) return;
      if(e.key==="Escape") close();
      else if(e.key==="ArrowLeft") show(idx-1);
      else if(e.key==="ArrowRight") show(idx+1);
    });
  }

  /* ---------- INIT ---------- */
  document.addEventListener("DOMContentLoaded", function(){
    initNav();
    initFloating();
    initHero();
    buildGrids();
    initGallery();
    initReveal();
    document.querySelectorAll(".feature__media img, .hero__media img, .about-split img, .band__bg img")
      .forEach(function(img){ /* eager-ish, leave as is */ });
  });
})();
