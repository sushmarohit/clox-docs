"use strict";!function(e){new Lenis({autoRaf:!0});e(window).on("load",function(){var t=e("#preloader");t.length&&t.hide(),e("body").css("overflow","visible")});[].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]')).map(function(e){return new bootstrap.Tooltip(e)});e("#tv-nav-monthly").length&&function(){const t={monthly:e("#tv-nav-monthly"),yearly:e("#tv-nav-yearly"),switcher:e("#tv-switcher-input"),tabMonthly:e("#tv-tab-monthly"),tabYearly:e("#tv-tab-yearly")},a=e=>{t.switcher.prop("checked",e),t.monthly.toggleClass("is-active",e),t.yearly.toggleClass("is-active",!e),t.tabMonthly.toggleClass("tv-tab-hide",!e),t.tabYearly.toggleClass("tv-tab-hide",e)};[t.monthly,t.yearly].forEach(e=>e.on("click",()=>a(e.is(t.monthly)))),t.switcher.on("click",()=>a(!t.monthly.hasClass("is-active")))}();var t,a=e(".offcanvas-nav-btn"),o=e(".navbar:not(.navbar-clone) .offcanvas-nav");function s(e){const t=e.currentTarget,a=t.nextElementSibling;a.classList.contains("show")||t.closest(".dropdown-menu").querySelectorAll(".show").forEach(e=>e.classList.remove("show")),a.classList.toggle("show");const o=t.closest("li.nav-item.dropdown.show");o&&o.addEventListener("hidden.bs.dropdown",()=>{document.querySelectorAll(".dropdown-submenu .show").forEach(e=>e.classList.remove("show"))}),e.preventDefault(),e.stopPropagation()}o.length&&(t=new bootstrap.Offcanvas(o[0],{scroll:!0}),a.on("click",function(){t&&(t._isShown?t.hide():t.show())})),document.querySelectorAll(".dropdown-menu a.dropdown-toggle").forEach(e=>{e.addEventListener("click",s)}),e(".btn").on("mouseenter",function(t){var a=e(this).offset(),o=t.pageX-a.left,s=t.pageY-a.top;e(this).find("span").css({top:s,left:o})}).on("mouseout",function(t){var a=e(this).offset(),o=t.pageX-a.left,s=t.pageY-a.top;e(this).find("span").css({top:s,left:o})}),e(window).on("scroll",function(){var t=e(".sticky-height"),a=e(".header-nav-wrapper");if(a.length){var o=a.outerHeight(),s=e(".header-top"),i=(s.length?s.outerHeight():0)+200;e(window).scrollTop()>i?(a.addClass("scroll-on"),t.length&&t.css("height",o+"px")):(a.removeClass("scroll-on"),t.length&&t.css("height","0"))}}),e(".canvas-menu .navbar .dropdown-toggle").append('<i class="fas fa-angle-down"></i>'),e(".canvas-menu .submenu").before('<i class="fas fa-angle-down switcher"></i>'),e(".vertical-menu li i.switcher").on("click",function(){var t=e(this).next(".submenu");t.slideToggle(300),t.parent().toggleClass("openmenu")}),e("button.burger-menu").on("click",function(){e(".canvas-menu").toggleClass("open"),e(".main-overlay").toggleClass("active")}),e(".canvas-menu .canvas-close, .main-overlay").on("click",function(){e(".canvas-menu").removeClass("open"),e(".main-overlay").removeClass("active")}),new PureCounter({decimals:0}),e(document).ready(function(){jarallax(document.querySelectorAll(".jarallax"),{speed:.5})}),"undefined"!=typeof Fancybox&&Fancybox.bind&&Fancybox.bind("[data-fancybox]",{Thumbs:{autoStart:!1},Toolbar:{display:["close"]},animated:!0});document.querySelectorAll(".social-share .plus").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();const a=e.closest(".team-entry");document.querySelectorAll(".team-entry.active").forEach(e=>{e!==a&&e.classList.remove("active")}),a.classList.toggle("active")})}),e(".team-card .link-icon").on("click",function(t){t.preventDefault();var a=e(this);a.closest(".team-card").find(".social-share").toggleClass("active"),a.toggleClass("icon-active")}),e(".faq-accordion .accordion-collapse").on("show.bs.collapse",function(){e(this).closest(".accordion-item").addClass("active")}),e(".faq-accordion .accordion-collapse").on("hide.bs.collapse",function(){e(this).closest(".accordion-item").removeClass("active")});new Swiper(".hero-slider",{slidesPerView:1,autoplay:{delay:4e3,disableOnInteraction:!1},loop:!0,spaceBetween:0,effect:"creative",speed:1500,creativeEffect:{prev:{scale:1,opacity:0,translate:[0,0,0]},next:{scale:1.2,opacity:0,translate:[0,0,0]}},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"}}),new Swiper(".hero-slider2",{autoplay:{delay:4e3,disableOnInteraction:!1},loop:!0,spaceBetween:0,effect:"creative",speed:900,creativeEffect:{prev:{scale:1.02,opacity:0,translate:[0,0,0]},next:{scale:1.2,opacity:0,translate:[0,0,0]}},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},on:{slideChangeTransitionStart:function(){gsap.set(".slide-content > *",{opacity:0,y:20}),gsap.set(".hero-slider2 .abs-img",{opacity:0,y:20})},slideChangeTransitionEnd:function(){const e=document.querySelector(".swiper-slide-active");e&&(gsap.to(e.querySelectorAll(".slide-content > *"),{opacity:1,y:0,duration:.5,stagger:.08,ease:"power3.out"}),gsap.to(e.querySelectorAll(".hero-slider2 .abs-img"),{opacity:1,y:0,duration:.8,stagger:.15,ease:"power3.out"}))}}}),new Swiper(".hero-slider3",{slidesPerView:1,loop:!0,speed:1500,spaceBetween:0,effect:"fade",autoplay:{delay:5e3,disableOnInteraction:!1},fadeEffect:{crossFade:!0}}),new Swiper(".category-carousel",{loop:!0,spaceBetween:30,speed:1e3,autoplay:!0,navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},breakpoints:{0:{slidesPerView:1},768:{slidesPerView:2},992:{slidesPerView:2},1200:{slidesPerView:3},1600:{slidesPerView:4}}}),new Swiper(".service-slider2",{slidesPerView:"auto",loop:!0,speed:600,autoplay:!0,spaceBetween:30,navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"}});e(".marque-active").length&&e(".marque-active").marquee({gap:48,speed:80,delayBeforeStart:0,direction:"left",duplicated:!0,pauseOnHover:!0,startVisible:!0});let i=e(".choose-tab.active"),n=e(".nav-link.active"),r=!1;e("[data-tab]").on("mouseenter",function(){const t=e(this),a=e(t.data("tab"));t.hasClass("active")||r||(r=!0,a.addClass("active").css({opacity:0,zIndex:2}),i.css({zIndex:1}),gsap.timeline({onComplete:()=>{n.removeClass("active"),i.removeClass("active"),t.addClass("active"),n=t,i=a,r=!1}}).to(i,{opacity:0,duration:.4,ease:"power2.inOut"},0).to(a,{opacity:1,duration:.5,ease:"power2.inOut"},0))});new Swiper(".review-carousel3",{loop:!0,speed:800,autoplay:{delay:5e3,disableOnInteraction:!1},pagination:{el:".swiper-pagination",type:"progressbar"},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"}}),new Swiper(".services-carousel",{loop:!0,spaceBetween:30,speed:600,autoplay:!0,pagination:{el:".ct-pagination .swiper-pagination",clickable:!0},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},breakpoints:{0:{slidesPerView:1},768:{slidesPerView:2},992:{slidesPerView:3},1400:{slidesPerView:"auto"}}}),new Swiper(".video-slider",{loop:!0,speed:600,effect:"fade",spaceBetween:0,autoplay:{delay:6e3,disableOnInteraction:!1}}),new Swiper(".brands-carousel",{loop:!0,autoplay:!0,speed:600,spaceBetween:30,breakpoints:{0:{slidesPerView:1},768:{slidesPerView:4},992:{slidesPerView:6}}}),new Swiper(".work-carousel",{loop:!0,autoplay:!0,speed:1e3,slidesPerView:"auto",centerSlides:!0,autoplay:{delay:2500,disableOnInteraction:!1},spaceBetween:30}),new Swiper(".brands-carousel2",{loop:!0,spaceBetween:0,slidesPerView:5,autoplay:{delay:2500,disableOnInteraction:!1},freeMode:!0,freeModeMomentum:!1,grabCursor:!0,breakpoints:{0:{slidesPerView:2},768:{slidesPerView:4},992:{slidesPerView:5}}}),new Swiper(".portfolio-carousel",{loop:!0,autoplay:!0,speed:800,spaceBetween:30,navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},breakpoints:{0:{slidesPerView:1},768:{slidesPerView:2},992:{slidesPerView:3},1400:{slidesPerView:4}}}),new Swiper(".review-slider",{loop:!0,autoplay:!0,speed:800,slidesPerView:1,navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},pagination:{el:".swiper-pagination",clickable:!0}}),new Swiper(".review3-carousel",{loop:!0,autoplay:!0,speed:800,spaceBetween:30,navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},breakpoints:{0:{slidesPerView:1},768:{slidesPerView:2},992:{slidesPerView:3}}});var l=new Swiper(".product-thumb",{spaceBetween:10,slidesPerView:4,freeMode:!0,watchSlidesProgress:!0,navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},breakpoints:{320:{direction:"horizontal",slidesPerView:3},576:{direction:"vertical",slidesPerView:4}}});new Swiper(".coverItem",{spaceBetween:10,thumbs:{swiper:l}});e(".quantity").on("click",".plus, .minus",function(){const t=e(this),a=t.closest(".quantity").find(".qty");let o=parseFloat(a.val()),s=parseFloat(a.attr("max")),i=parseFloat(a.attr("min")),n=a.attr("step");o&&!isNaN(o)||(o=1),s&&!isNaN(s)||(s=""),i&&!isNaN(i)||(i=1),n="any"===n||""===n||void 0===n||isNaN(parseFloat(n))?1:parseFloat(n);const r=(n.toString().split(".")[1]||"").length;t.hasClass("plus")?s&&o>=s?a.val(s):a.val((o+n).toFixed(r)):o<=i?a.val(i):a.val((o-n).toFixed(r)),a.trigger("change")}),e(".tv-select").niceSelect(),e(document).ready(function(){!function(){const t=e(".scroll-top"),a=e(".scroll-top path");if(t.length&&a.length){const o=a[0],s=o.getTotalLength();a.css({transition:"none","stroke-dasharray":`${s} ${s}`,"stroke-dashoffset":s}),o.getBoundingClientRect(),a.css("transition","stroke-dashoffset 10ms linear");const i=function(){const t=e(window).scrollTop(),o=e(document).height()-e(window).height(),i=s-t*s/o;a.css("stroke-dashoffset",i)};i(),e(window).on("scroll",i);const n=50;e(window).on("scroll",function(){e(window).scrollTop()>n?t.addClass("show"):t.removeClass("show")}),t.on("click",function(t){t.preventDefault(),e("html, body").animate({scrollTop:0},600,"swing")})}}()}),e(window).on("load",function(){var t=e("#gallery-container");t.isotope({itemSelector:".grid-item",percentPosition:!0,masonry:{columnWidth:".grid-sizer"}}),e(".portfolio-menu .nav-link").on("click",function(a){a.preventDefault();var o=e(this).attr("data-filter");t.isotope({filter:o}),e(".portfolio-menu .nav-link").removeClass("active"),e(this).addClass("active")})});let c=document.querySelectorAll(".sec-title");if(c.length){let e=.03,t=20,a=.1,o="power2.out";c.forEach(s=>{let i=new SplitText(s,{type:"chars, words"});gsap.from(i.chars,{duration:1,delay:a,x:t,autoAlpha:0,stagger:e,ease:o,scrollTrigger:{trigger:s,start:"top 85%"}})})}e(".fadeInUp").length>0&&gsap.utils.toArray(".fadeInUp").forEach(e=>{let t=e.getAttribute("data-fade-offset")||40,a=e.getAttribute("data-duration")||.75,o=e.getAttribute("data-fade-from")||"bottom",s=e.getAttribute("data-on-scroll")||1,i=e.getAttribute("data-delay")||.15,n={opacity:0,ease:e.getAttribute("data-ease")||"power2.out",duration:a,delay:i,x:"left"==o?-t:"right"==o?t:0,y:"top"==o?-t:"bottom"==o?t:0};1==s&&(n.scrollTrigger={trigger:e,start:"top 85%"}),gsap.from(e,n)}),e("#ship_time").timepicker({timeFormat:"h:mm p",interval:60}),e("#ship_date").datepicker({format:"mm-dd-yyyy"});e(".progress-circle-item").each(function(){const t=e(this),a=t.find(".number"),o=t.find(".progress-stroke"),s=parseFloat(a.attr("data-target"));e({Counter:0}).animate({Counter:s},{duration:1500,easing:"swing",step:function(){a.text(Math.ceil(this.Counter)+"%");let e=188.5-this.Counter/100*188.5;o.css("stroke-dashoffset",e)}})})}(jQuery);

/* === Extracted Page Scripts (moved from inline <script> tags) === */

/* --- From contact.html (inline script #1) --- */
(function () {
         var form = document.getElementById("cloxEnquiryForm");
         var errBox = document.getElementById("ctFormError");
         var successBox = document.getElementById("ctSuccessState");
         var sendAnotherBtn = document.getElementById("ctSendAnotherBtn");
         if (!form || !successBox) return;

         form.addEventListener("submit", function (e) {
            e.preventDefault();
            var name = document.getElementById("ctFullName").value.trim();
            var email = document.getElementById("ctEmail").value.trim();
            var subject = document.getElementById("ctSubject").value.trim();
            var message = document.getElementById("ctMessage").value.trim();
            var consent = document.getElementById("ctConsent").checked;
            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (!name || !emailOk || !subject || !message || !consent) {
               if (errBox) errBox.style.display = "block";
               return;
            }
            if (errBox) errBox.style.display = "none";
            form.style.display = "none";
            successBox.classList.add("is-visible");
         });

         if (sendAnotherBtn) {
            sendAnotherBtn.addEventListener("click", function () {
               form.reset();
               successBox.classList.remove("is-visible");
               form.style.display = "block";
            });
         }
      })();

/* --- From faq.html (inline script #1) --- */
(function () {
         var tabs = document.querySelectorAll("[data-faq-tab]");
         var panes = document.querySelectorAll(".faq-category-block");
         if (!tabs.length || !panes.length) return;

         function activateFaqTab(targetId) {
            tabs.forEach(function (tab) {
               var isMatch = tab.getAttribute("data-faq-tab") === targetId;
               tab.classList.toggle("active", isMatch);
               tab.setAttribute("aria-selected", isMatch ? "true" : "false");
            });
            panes.forEach(function (pane) {
               pane.classList.toggle("active", pane.id === targetId);
            });
         }

         tabs.forEach(function (tab) {
            tab.addEventListener("click", function (e) {
               e.preventDefault();
               var targetId = tab.getAttribute("data-faq-tab");
               if (targetId) activateFaqTab(targetId);
            });
         });

         if (window.location.hash) {
            var hashId = window.location.hash.replace("#", "");
            if (document.getElementById(hashId) && document.getElementById(hashId).classList.contains("faq-category-block")) {
               activateFaqTab(hashId);
            }
         }
      })();

/* --- From faq.html (inline script #2) --- */
// Auto-number FAQ questions in page order
   document.querySelectorAll('.faq-num-badge').forEach(function (b, i) { b.textContent = String(i + 1).padStart(2, '0'); });

/* --- From index.html (inline script #1) --- */
(function(){
      const track = document.querySelector("[data-services-track]");
      if (!track) return;
      const grid = track.querySelector(".services__grid");
      const items = grid ? Array.from(grid.children) : [];
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pauseWait = 2600, speed = 55;
      let dragging = false, hovered = false, focused = false, visible = true;
      let resumeAt = 0, lastTime = 0, loopWidth = 0, scrollPos = 0;

      if (grid && !reduced) {
         items.forEach(item => {
            const clone = item.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            clone.querySelectorAll("a, button, input, select, textarea").forEach(el => el.setAttribute("tabindex", "-1"));
            grid.appendChild(clone);
         });
      }

      function measure() {
         const first = grid ? grid.firstElementChild : null;
         const firstClone = grid ? grid.children[items.length] : null;
         loopWidth = first && firstClone ? firstClone.offsetLeft - first.offsetLeft : 0;
         track.classList.toggle("is-scrollable", track.scrollWidth - track.clientWidth > 2);
      }
      measure();
      window.addEventListener("resize", measure);
      window.addEventListener("load", measure);

      let pid = null, startX = 0, startScroll = 0, moved = false, suppressClick = false;
      track.addEventListener("pointerdown", e => {
         resumeAt = performance.now() + pauseWait;
         if (e.pointerType === "touch" || e.button !== 0) return;
         pid = e.pointerId;
         startX = e.clientX;
         startScroll = track.scrollLeft;
         moved = false;
         dragging = true;
         track.classList.add("is-dragging");
         try { track.setPointerCapture(e.pointerId); } catch (_) {}
      });
      track.addEventListener("pointermove", e => {
         if (pid !== e.pointerId) return;
         const dx = e.clientX - startX;
         if (Math.abs(dx) > 4) moved = true;
         track.scrollLeft = startScroll - dx;
      });
      function endDrag(e) {
         if (pid !== e.pointerId) return;
         pid = null;
         dragging = false;
         resumeAt = performance.now() + pauseWait;
         track.classList.remove("is-dragging");
         if (typeof track.hasPointerCapture === "function" && track.hasPointerCapture(e.pointerId)) {
            track.releasePointerCapture(e.pointerId);
         }
         if (moved) {
            suppressClick = true;
            setTimeout(() => { suppressClick = false; }, 80);
         }
      }
      track.addEventListener("pointerup", endDrag);
      track.addEventListener("pointercancel", endDrag);
      track.addEventListener("dragstart", e => e.preventDefault());
      track.addEventListener("click", e => {
         if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
      }, true);
      track.addEventListener("mouseenter", () => { hovered = true; });
      track.addEventListener("mouseleave", () => { hovered = false; });
      track.addEventListener("focusin", () => { focused = true; });
      track.addEventListener("focusout", () => { focused = false; });
      track.addEventListener("wheel", () => { resumeAt = performance.now() + pauseWait; }, { passive: true });

      if ("IntersectionObserver" in window) {
         new IntersectionObserver(entries => {
            if (entries[0]) visible = entries[0].isIntersecting;
         }, { rootMargin: "120px" }).observe(track);
      }

      if (!reduced) {
         function tick(now) {
            const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
            lastTime = now;
            if (!visible || hovered || focused || dragging || document.hidden || now < resumeAt || loopWidth <= 0) {
               scrollPos = track.scrollLeft;
            } else {
               if (Math.abs(track.scrollLeft - scrollPos) > 2) scrollPos = track.scrollLeft;
               scrollPos -= speed * dt;
               if (scrollPos <= 0) scrollPos += loopWidth;
               track.scrollLeft = scrollPos;
            }
            window.requestAnimationFrame(tick);
         }
         window.requestAnimationFrame(tick);
      }

      /* Tonnage count-up with dot separator (358.895.941) */
      const tonnageEl = document.querySelector("[data-tonnage-count]");
      if (tonnageEl && !reduced && "IntersectionObserver" in window) {
         const target = +tonnageEl.getAttribute("data-tonnage-count") || 358895941;
         const formatDot = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
         const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
               if (!en.isIntersecting) return;
               io.unobserve(en.target);
               const t0 = performance.now(), dur = 2000;
               (function step(t) {
                  const p = Math.min((t - t0) / dur, 1);
                  const e = 1 - Math.pow(1 - p, 3);
                  tonnageEl.textContent = formatDot(target * e);
                  if (p < 1) requestAnimationFrame(step);
               })(t0);
            });
         }, { threshold: 0.35 });
         io.observe(tonnageEl);
      }

      /* Special Industry Slider */
      const sTrack = document.querySelector("[data-special-track]");
      const sCards = Array.from(document.querySelectorAll("[data-special-card]"));
      const sBtns = Array.from(document.querySelectorAll("[data-special-to]"));
      const sIdx = document.querySelector("[data-special-index]");
      const sPager = document.querySelector("[data-special-pager]");
      if (sTrack && sCards.length) {
         let sActive = 0, sDragging = false, sHovered = false, sFocused = false, sVisible = true;
         let sResumeAt = 0, sLastTime = 0, sLoopW = 0, sScrollPos = 0;
         const sSpeed = 58;

         if (!reduced) {
            sCards.forEach(card => {
               const clone = card.cloneNode(true);
               clone.removeAttribute("data-special-card");
               clone.classList.remove("is-active");
               clone.setAttribute("aria-hidden", "true");
               clone.setAttribute("tabindex", "-1");
               clone.querySelectorAll("a, button, input, select, textarea").forEach(el => el.setAttribute("tabindex", "-1"));
               sTrack.appendChild(clone);
            });
         }

         function setActiveSpecial(idx) {
            const next = ((idx % sCards.length) + sCards.length) % sCards.length;
            if (next === sActive) return;
            sActive = next;
            sCards.forEach((c, i) => c.classList.toggle("is-active", i === sActive));
            sBtns.forEach((b, i) => b.classList.toggle("is-active", i === sActive));
            if (sIdx) sIdx.textContent = String(sActive + 1).padStart(2, "0");
         }

         function measureSpecial() {
            const first = sCards[0];
            const firstClone = sTrack.children[sCards.length];
            sLoopW = first && firstClone ? firstClone.offsetLeft - first.offsetLeft : 0;
            sTrack.classList.toggle("is-scrollable", sTrack.scrollWidth - sTrack.clientWidth > 2);
         }
         measureSpecial();
         window.addEventListener("resize", measureSpecial);
         window.addEventListener("load", measureSpecial);

         sBtns.forEach((btn, i) => {
            btn.addEventListener("click", () => {
               const first = sCards[0], dest = sCards[i];
               if (!first || !dest) return;
               const targetX = dest.offsetLeft - first.offsetLeft;
               sResumeAt = performance.now() + pauseWait;
               setActiveSpecial(i);
               sTrack.scrollTo({ left: targetX, behavior: "smooth" });
               sScrollPos = targetX;
            });
         });

         let spid = null, sStartX = 0, sStartScroll = 0, sMoved = false, sSuppress = false;
         sTrack.addEventListener("pointerdown", e => {
            sResumeAt = performance.now() + pauseWait;
            if (e.pointerType === "touch" || e.button !== 0) return;
            spid = e.pointerId;
            sStartX = e.clientX;
            sStartScroll = sTrack.scrollLeft;
            sMoved = false;
            sDragging = true;
            sTrack.classList.add("is-dragging");
            try { sTrack.setPointerCapture(e.pointerId); } catch (_) {}
         });
         sTrack.addEventListener("pointermove", e => {
            if (spid !== e.pointerId) return;
            const dx = e.clientX - sStartX;
            if (Math.abs(dx) > 4) sMoved = true;
            let nextScroll = sStartScroll - dx;
            if (sLoopW > 0) nextScroll = ((nextScroll % sLoopW) + sLoopW) % sLoopW;
            sTrack.scrollLeft = nextScroll;
            sScrollPos = nextScroll;
         });
         function endSpecialDrag(e) {
            if (spid !== e.pointerId) return;
            spid = null;
            sDragging = false;
            sResumeAt = performance.now() + pauseWait;
            sTrack.classList.remove("is-dragging");
            if (typeof sTrack.hasPointerCapture === "function" && sTrack.hasPointerCapture(e.pointerId)) {
               sTrack.releasePointerCapture(e.pointerId);
            }
            if (sMoved) {
               sSuppress = true;
               setTimeout(() => { sSuppress = false; }, 80);
            }
         }
         sTrack.addEventListener("pointerup", endSpecialDrag);
         sTrack.addEventListener("pointercancel", endSpecialDrag);
         sTrack.addEventListener("dragstart", e => e.preventDefault());
         sTrack.addEventListener("click", e => {
            if (sSuppress) { e.preventDefault(); e.stopPropagation(); sSuppress = false; }
         }, true);
         sTrack.addEventListener("mouseenter", () => { sHovered = true; });
         sTrack.addEventListener("mouseleave", () => { sHovered = false; });
         sTrack.addEventListener("focusin", () => { sFocused = true; });
         sTrack.addEventListener("focusout", () => { sFocused = false; });
         sTrack.addEventListener("wheel", () => { sResumeAt = performance.now() + pauseWait; }, { passive: true });
         if (sPager) {
            sPager.addEventListener("mouseenter", () => { sHovered = true; });
            sPager.addEventListener("mouseleave", () => { sHovered = false; });
         }
         if ("IntersectionObserver" in window) {
            new IntersectionObserver(entries => {
               if (entries[0]) sVisible = entries[0].isIntersecting;
            }, { rootMargin: "120px" }).observe(sTrack);
         }
         if (!reduced) {
            function tickSpecial(now) {
               const dt = sLastTime ? Math.min((now - sLastTime) / 1000, 0.05) : 0;
               sLastTime = now;
               if (!sVisible || sHovered || sFocused || sDragging || document.hidden || now < sResumeAt || sLoopW <= 0) {
                  sScrollPos = sTrack.scrollLeft;
               } else {
                  if (Math.abs(sTrack.scrollLeft - sScrollPos) > 2) sScrollPos = sTrack.scrollLeft;
                  sScrollPos += sSpeed * dt;
                  if (sScrollPos >= sLoopW) sScrollPos -= sLoopW;
                  sTrack.scrollLeft = sScrollPos;
               }
               if (sLoopW > 0) {
                  const norm = ((sScrollPos % sLoopW) + sLoopW) % sLoopW;
                  const idx = Math.floor((norm / sLoopW) * sCards.length) % sCards.length;
                  setActiveSpecial(idx);
               }
               window.requestAnimationFrame(tickSpecial);
            }
            window.requestAnimationFrame(tickSpecial);
         }
      }
   })();

/* --- From index.html (inline script #2) --- */
(function(){
     const sec = document.getElementById("why-clox"); if (!sec) return;
     const ICONS = {
       doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
       coin:'<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6"/>',
       clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
       eyeoff:'<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7M6.6 6.6A13 13 0 0 0 2 12s3 7 10 7a10 10 0 0 0 5.4-1.6M2 2l20 20"/>',
       trend:'<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
       users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
       chart:'<path d="M4 20V14M9 20V10M14 20V12M19 20V5"/><path d="M3 10l5-4 4 3 7-6"/><path d="M15 3h4v4"/>',
       target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
       zap:'<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
       pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
       gem:'<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M11 3 8 9l4 13 4-13-3-6M2 9h20"/>',
       swap:'<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>'
     };
     const svg = (k, w) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[k] + '</svg>';

     const data = [
       {pi:"doc",  p:"Manual Data Entry",      pd:"Error-prone paperwork that wastes time.",
        si:"chart",s:"Data-Driven Insights",   sd:"Automated capture replaces paperwork."},
       {pi:"coin", p:"Rate Errors & Disputes", pd:"Wrong rates and pricing conflicts.",
        si:"target",s:"Smart Rate Matching",   sd:"Accurate real-time rates, zero risk."},
       {pi:"clock",p:"Slow Response Times",    pd:"Delayed updates and communication.",
        si:"zap",  s:"Real-Time Visibility",   sd:"Instant alerts and live status."},
       {pi:"eyeoff",p:"Limited Visibility",    pd:"No full view of shipment movement.",
        si:"pin",  s:"End-to-End Tracking",    sd:"Live GPS and proof of delivery."},
       {pi:"trend",p:"High Operational Cost",  pd:"Costly processes and poor routes.",
        si:"gem",  s:"Lower Costs, Higher Efficiency", sd:"Smart routes and open competition."},
       {pi:"users",p:"Manpower Intensive",     pd:"Endless calls and manual coordination.",
        si:"swap", s:"Transparent Bidding",    sd:"Automated carrier matching."}
     ];

     const $ = id => document.getElementById(id);
     const stage = $("cxStage"), pc = $("cxProblem"), sc = $("cxSolution");
     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
     let current = 0, timers = [], rotTimer = null, hover = false, focused = false;

     function renderP(i){ const d=data[i]; $("cxPIcon").innerHTML=svg(d.pi,1.7); $("cxPTitle").textContent=d.p; $("cxPDesc").textContent=d.pd; }
     function renderS(i){ const d=data[i]; $("cxSIcon").innerHTML=svg(d.si,2.2); $("cxSTitle").textContent=d.s; $("cxSDesc").textContent=d.sd; }

     /* both circles fade out and back in together */
     function showSlide(index){
       current = (index + data.length) % data.length;
       timers.forEach(clearTimeout); timers = [];
       const i = current;
       pc.classList.add("is-changing"); sc.classList.add("is-changing");
       timers.push(setTimeout(() => {
         renderP(i); renderS(i);
         pc.classList.remove("is-changing"); sc.classList.remove("is-changing");
         $("cxLive").textContent = "Problem: " + data[i].p + ". Solution: " + data[i].s + ".";
       }, 300));
       schedule();
     }

     /* auto-rotation: stops while hovered (laptop), touched (mobile) or keyboard-focused */
     const SPEED = 2600, RESUME_AFTER_TOUCH = 2500;
     let touchHold = false, resumeTimer = null;
     function schedule(){
       clearTimeout(rotTimer);
       if (reduced || hover || focused || touchHold || document.hidden) return;
       rotTimer = setTimeout(() => showSlide(current + 1), SPEED);
     }

     /* laptop: pause while the cursor is over the circles, resume when it leaves */
     stage.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hover = true; schedule(); } });
     stage.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hover = false; schedule(); } });

     /* mobile: pause while the finger is down, resume a moment after release; swipe changes slide */
     let sx = null;
     stage.addEventListener("pointerdown", e => {
       if (e.pointerType === "mouse") return;
       sx = e.clientX; touchHold = true; clearTimeout(resumeTimer); schedule();
     });
     function touchEnd(e){
       if (e.pointerType === "mouse" || sx === null) return;
       const dx = e.clientX - sx; sx = null;
       if (e.type === "pointerup" && Math.abs(dx) > 40) showSlide(current + (dx < 0 ? 1 : -1));
       clearTimeout(resumeTimer);
       resumeTimer = setTimeout(() => { touchHold = false; schedule(); }, RESUME_AFTER_TOUCH);
     }
     stage.addEventListener("pointerup", touchEnd);
     stage.addEventListener("pointercancel", touchEnd);

     /* keyboard */
     stage.addEventListener("focus", () => { if (stage.matches(":focus-visible")) { focused = true; schedule(); } });
     stage.addEventListener("blur", () => { focused = false; schedule(); });
     stage.addEventListener("keydown", e => {
       if (e.key === "ArrowRight") showSlide(current + 1);
       else if (e.key === "ArrowLeft") showSlide(current - 1);
       else if (e.key === " " || e.key === "Enter") { e.preventDefault(); focused = !focused; schedule(); }
     });

     /* don't rotate in a background tab */
     document.addEventListener("visibilitychange", schedule);

     function countUp(el){
       const to=+el.dataset.count, pre=el.dataset.prefix||"", suf=el.dataset.suffix||"", t0=performance.now(), dur=1200;
       (function step(t){ const p=Math.min((t-t0)/dur,1), e=1-Math.pow(1-p,3);
         el.textContent=pre+Math.round(to*e)+suf; if(p<1) requestAnimationFrame(step); })(t0);
     }
     if (!reduced && "IntersectionObserver" in window) {
       const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); } }), {threshold:.6});
       sec.querySelectorAll("[data-count]").forEach(el => io.observe(el));
     }

     renderP(0); renderS(0); showSlide(0);
   })();

/* --- From index.html (inline script #3) --- */
// Auto-number home FAQ questions
   document.querySelectorAll('#tv-accordion .accordion-button').forEach(function (btn, i) {
      var b = document.createElement('span'); b.className = 'faq-num-badge'; b.textContent = String(i + 1).padStart(2, '0'); btn.insertBefore(b, btn.firstChild);
   });

/* --- From index.html (inline script #4) --- */
(function () {
         if (typeof Swiper === "undefined") return;
         new Swiper(".industry-slider", {
            speed: 600,
            rewind: true,
            autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
            navigation: { nextEl: ".ind-next", prevEl: ".ind-prev" },
            pagination: { el: ".ind-dots", clickable: true },
            breakpoints: {
               0:   { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 10 },
               768: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 20 },
               992: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 24 }
            }
         });
         new Swiper(".rev-slider", {
            speed: 600,
            rewind: true,
            spaceBetween: 24,
            autoplay: { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
            navigation: { nextEl: ".rev-next", prevEl: ".rev-prev" },
            pagination: { el: ".rev-dots", clickable: true },
            breakpoints: {
               0:   { slidesPerView: 1 },
               768: { slidesPerView: 2 },
               1200: { slidesPerView: 3 }
            }
         });
         (function () {
            var st = document.getElementById("cmpStage");
            if (!st) return;
            st.classList.add("cmp-ready");
            if ("IntersectionObserver" in window) {
               new IntersectionObserver(function (e, o) {
                  if (e[0].isIntersecting) { st.classList.add("go"); o.disconnect(); }
               }, { threshold: 0.15 }).observe(st);
            } else { st.classList.add("go"); }
         })();
         (function () {
            var root = document.getElementById("cmpLegacy");
            if (!root) return;
            var steps = root.querySelectorAll(".lg-step");
            steps.forEach(function (li) {
               var btn = li.querySelector(".lg-btn");
               btn.addEventListener("click", function () {
                  var open = li.classList.contains("is-open");
                  steps.forEach(function (o) {
                     o.classList.remove("is-open");
                     o.querySelector(".lg-btn").setAttribute("aria-expanded", "false");
                  });
                  if (!open) {
                     li.classList.add("is-open");
                     btn.setAttribute("aria-expanded", "true");
                  }
               });
            });
            var fill = document.getElementById("lgFill"), clock = document.getElementById("lgClock");
            function fmt(m) { return Math.floor(m / 60) + "h " + ("0" + Math.round(m % 60)).slice(-2) + "m"; }
            function run() {
               fill.style.width = "100%";
               var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
               if (reduce) { clock.textContent = "8h 00m"; return; }
               var t0 = null, dur = 3200;
               (function tick(ts) {
                  if (!t0) t0 = ts;
                  var k = Math.min((ts - t0) / dur, 1);
                  clock.textContent = fmt(480 * (1 - Math.pow(1 - k, 2)));
                  if (k < 1) requestAnimationFrame(tick);
               })(performance.now());
            }
            if ("IntersectionObserver" in window) {
               new IntersectionObserver(function (e, o) {
                  if (e[0].isIntersecting) { setTimeout(run, 500); o.disconnect(); }
               }, { threshold: 0.3 }).observe(root);
            } else { run(); }
         })();
      })();
//# sourceMappingURL=custom.js.map
