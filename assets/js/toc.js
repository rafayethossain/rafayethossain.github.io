/* ==========================================================================
   Table of contents for long posts.
   Builds a native <details> block from the post's h2/h3 headings, inserts it
   above the article body, and highlights the section currently in view.
   No dependencies; no-ops on pages without a post body or with < 3 headings.
   ========================================================================== */

(function () {
  "use strict";

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\u00c0-\uffff\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function init() {
    var post = document.querySelector(".blog-post");
    if (!post) {
      return;
    }

    var headings = Array.prototype.slice.call(post.querySelectorAll("h2, h3"));
    // Skip headings that belong to embedded widgets, not the article itself.
    headings = headings.filter(function (h) {
      return !h.closest(".post-toc") && h.textContent.trim().length > 0;
    });

    if (headings.length < 3) {
      return;
    }

    var usedIds = {};
    headings.forEach(function (heading, index) {
      if (!heading.id) {
        var base = slugify(heading.textContent) || "section-" + (index + 1);
        var candidate = base;
        var suffix = 2;
        while (usedIds[candidate] || document.getElementById(candidate)) {
          candidate = base + "-" + suffix;
          suffix += 1;
        }
        heading.id = candidate;
      }
      usedIds[heading.id] = true;
    });

    var details = document.createElement("details");
    details.className = "post-toc";

    var summary = document.createElement("summary");
    summary.textContent = "On this page";
    details.appendChild(summary);

    var list = document.createElement("ol");
    headings.forEach(function (heading) {
      var item = document.createElement("li");
      item.className = heading.tagName === "H3" ? "toc-level-3" : "toc-level-2";

      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent.trim();

      item.appendChild(link);
      list.appendChild(item);
    });
    details.appendChild(list);

    post.parentNode.insertBefore(details, post);

    // Hide redundant manual in-post TOC blocks when the automatic TOC is shown.
    // Matches common patterns like "Quick Links..." or "Table of Contents".
    var manualTocPattern = /quick links?|table of contents|on this page/i;
    var topNodes = Array.prototype.slice.call(post.children).slice(0, 8);
    topNodes.forEach(function (node) {
      if (node.classList && node.classList.contains("post-toc")) return;
      var text = (node.textContent || "").trim();
      if (!text || text.length > 60) return;
      if (!manualTocPattern.test(text)) return;
      // Hide the label and its adjacent link list, if present.
      node.style.display = "none";
      var next = node.nextElementSibling;
      if (next && (next.tagName === "UL" || next.tagName === "OL")) {
        // Only hide lists that look like anchor links.
        var linksInList = next.querySelectorAll('a[href^="#"]');
        if (linksInList.length >= 2) {
          next.style.display = "none";
          // Also hide a trailing HR if it's directly after the list.
          var after = next.nextElementSibling;
          if (after && after.tagName === "HR") {
            after.style.display = "none";
          }
        }
      }
    });

    // Active-section highlighting. Uses the navbar offset as the reading line.
    var links = Array.prototype.slice.call(details.querySelectorAll("a"));
    var byId = {};
    links.forEach(function (link) {
      byId[link.getAttribute("href").slice(1)] = link;
    });

    var setCurrent = function (id) {
      links.forEach(function (link) {
        if (link === byId[id]) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    if ("IntersectionObserver" in window) {
      var visible = new Set();
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              visible.add(entry.target.id);
            } else {
              visible.delete(entry.target.id);
            }
          });

          // Pick the topmost visible heading in document order.
          var current = null;
          headings.forEach(function (heading) {
            if (!current && visible.has(heading.id)) {
              current = heading.id;
            }
          });
          if (current) {
            setCurrent(current);
          }
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
      );
      headings.forEach(function (heading) {
        observer.observe(heading);
      });
    }

    // Opening the list should not leave the user stranded at the top.
    summary.addEventListener("click", function () {
      window.requestAnimationFrame(function () {
        var rect = details.getBoundingClientRect();
        if (rect.top < 0) {
          details.scrollIntoView({ block: "start", behavior: "auto" });
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
