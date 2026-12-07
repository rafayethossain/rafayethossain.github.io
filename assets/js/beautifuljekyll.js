// Dean Attali / Beautiful Jekyll 2023

let BeautifulJekyllJS = {

  bigImgEl : null,
  numImgs : null,

  init : function() {
    setTimeout(BeautifulJekyllJS.initNavbar, 10);

    // Shorten the navbar after scrolling a little bit down.
    // The navbar is position:fixed, so measure the window scroll offset, not the element.
    let navbarTicking = false;
    const syncNavbar = function () {
      if (window.scrollY > 50) {
        $(".navbar").addClass("top-nav-short");
      } else {
        $(".navbar").removeClass("top-nav-short");
      }
      navbarTicking = false;
    };
    $(window).on("scroll", function () {
      if (!navbarTicking) {
        navbarTicking = true;
        window.requestAnimationFrame(syncNavbar);
      }
    });
    syncNavbar();

    // On mobile, hide the avatar when expanding the navbar menu
    $('#main-navbar').on('show.bs.collapse', function () {
      $(".navbar").addClass("top-nav-expanded");
    });
    $('#main-navbar').on('hidden.bs.collapse', function () {
      $(".navbar").removeClass("top-nav-expanded");
    });

    // Wire up search before the hero image code, so a failure there can never
    // leave the search button dead.
    BeautifulJekyllJS.initSearch();

    // show the big header image
    BeautifulJekyllJS.initImgs();
  },

  initNavbar : function() {
    // Set the navbar-dark/light class based on its background color.
    // Re-run whenever the theme flips so Bootstrap contrast classes stay correct.
    const apply = function () {
      const cssColor = $('.navbar').css("background-color") || "";
      const rgb = cssColor.replace(/[^\d,]/g, '').split(",");
      if (rgb.length < 3) { return; }
      const brightness = Math.round(( // http://www.w3.org/TR/AERT#color-contrast
        parseInt(rgb[0]) * 299 +
        parseInt(rgb[1]) * 587 +
        parseInt(rgb[2]) * 114
      ) / 1000);
      if (brightness <= 125) {
        $(".navbar").removeClass("navbar-light").addClass("navbar-dark");
      } else {
        $(".navbar").removeClass("navbar-dark").addClass("navbar-light");
      }
    };
    apply();
    document.addEventListener("themechange", function () {
      window.requestAnimationFrame(apply);
    });
  },

  initImgs : function() {
    // If the page was large images to randomly select from, choose an image
    if ($("#header-big-imgs").length > 0) {
      BeautifulJekyllJS.bigImgEl = $("#header-big-imgs");
      BeautifulJekyllJS.numImgs = BeautifulJekyllJS.bigImgEl.attr("data-num-img");

      // 2fc73a3a967e97599c9763d05e564189
      // set an initial image
      const imgInfo = BeautifulJekyllJS.getImgInfo();
      const src = imgInfo.src;
      const desc = imgInfo.desc;
      BeautifulJekyllJS.setImg(src, desc);

      // For better UX, prefetch the next image so that it will already be loaded when we want to show it
      const getNextImg = function() {
        const imgInfo = BeautifulJekyllJS.getImgInfo();
        const src = imgInfo.src;
        const desc = imgInfo.desc;

        const prefetchImg = new Image();
        prefetchImg.src = src;
        // if I want to do something once the image is ready: `prefetchImg.onload = function(){}`

        setTimeout(function(){
          const img = $("<div></div>").addClass("big-img-transition").css("background-image", 'url(' + src + ')');
          $(".intro-header.big-img").prepend(img);
          setTimeout(function(){ img.css("opacity", "1"); }, 50);

          // after the animation of fading in the new image is done, prefetch the next one
          //img.one("transitioned webkitTransitionEnd oTransitionEnd MSTransitionEnd", function(){
          setTimeout(function() {
            BeautifulJekyllJS.setImg(src, desc);
            img.remove();
            getNextImg();
          }, 1000);
          //});
        }, 6000);
      };

      // If there are multiple images, cycle through them
      if (BeautifulJekyllJS.numImgs > 1) {
        getNextImg();
      }
    }
  },

  getImgInfo : function() {
    const randNum = Math.floor((Math.random() * BeautifulJekyllJS.numImgs) + 1);
    const src = BeautifulJekyllJS.bigImgEl.attr("data-img-src-" + randNum);
    const desc = BeautifulJekyllJS.bigImgEl.attr("data-img-desc-" + randNum);

    return {
      src : src,
      desc : desc
    }
  },

  setImg : function(src, desc) {
    $(".intro-header.big-img").css("background-image", 'url(' + src + ')');
    // jQuery slim has no .show()/.hide(), so toggle display directly.
    if (typeof desc !== typeof undefined && desc !== false) {
      $(".img-desc").text(desc).css("display", "block");
    } else {
      $(".img-desc").css("display", "none");
    }
  },

  initSearch : function() {
    const overlayEl = document.getElementById("beautifuljekyll-search-overlay");
    if (!overlayEl) {
      return;
    }

    const trigger = document.getElementById("nav-search-link");
    const input = document.getElementById("nav-search-input");
    let lastFocused = null;

    function openSearch(e) {
      if (e) { e.preventDefault(); }
      lastFocused = document.activeElement;
      // Set display directly: the site loads jQuery slim, which has no .show()/.hide().
      overlayEl.style.display = "block";
      overlayEl.setAttribute("aria-hidden", "false");
      $("body").addClass("overflow-hidden");
      if (input) {
        input.focus();
        input.select();
      }
    }

    function closeSearch(e) {
      if (e) { e.preventDefault(); }
      overlayEl.style.display = "none";
      overlayEl.setAttribute("aria-hidden", "true");
      $("body").removeClass("overflow-hidden");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      } else if (trigger) {
        trigger.focus();
      }
    }

    if (trigger) {
      trigger.addEventListener("click", openSearch);
    }

    $("#nav-search-exit").on("click", closeSearch);

    $(document).on("keyup", function (e) {
      if (e.key === "Escape" && overlayEl.getAttribute("aria-hidden") === "false") {
        closeSearch(e);
      }
    });

    // Keep keyboard focus inside the open dialog.
    overlayEl.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") { return; }
      const focusables = overlayEl.querySelectorAll(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) { return; }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }
};

// 2fc73a3a967e97599c9763d05e564189

document.addEventListener('DOMContentLoaded', BeautifulJekyllJS.init);
