/* ==========================================================================
   Copy buttons for code blocks in posts.
   Adds an accessible "Copy" button to each code block inside .blog-post.
   Uses the Clipboard API with a fallback for older browsers. No dependencies;
   no-ops on pages without a post body.
   ========================================================================== */

(function () {
  "use strict";

  var FALLBACK_DELAY = 2200;

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopy(text);
        }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function getCodeText(pre) {
    var code = pre.querySelector("code");
    return (code || pre).textContent || "";
  }

  function findHost(pre) {
    var host = pre.closest(".highlighter-rouge");
    if (host) {
      return host;
    }
    host = pre.closest(".highlight");
    if (host) {
      return host;
    }
    var wrap = document.createElement("div");
    wrap.className = "code-copy-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    return wrap;
  }

  function addButton(pre) {
    var host = findHost(pre);
    if (host.classList.contains("code-copy-host")) {
      return;
    }
    host.classList.add("code-copy-host");

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code-btn";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code to clipboard");

    var resetTimer = null;

    function showState(state) {
      window.clearTimeout(resetTimer);
      if (state === "copied") {
        button.textContent = "Copied!";
        button.setAttribute("aria-label", "Code copied to clipboard");
        button.setAttribute("data-state", "copied");
      } else if (state === "failed") {
        button.textContent = "Copy failed";
        button.setAttribute("aria-label", "Copy failed. Select the code and copy manually.");
        button.setAttribute("data-state", "failed");
      } else {
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code to clipboard");
        button.removeAttribute("data-state");
        return;
      }

      resetTimer = window.setTimeout(function () {
        showState("idle");
      }, FALLBACK_DELAY);
    }

    button.addEventListener("click", function () {
      copyText(getCodeText(pre)).then(function (copied) {
        showState(copied ? "copied" : "failed");
      });
    });

    host.appendChild(button);
  }

  function init() {
    var post = document.querySelector(".blog-post");
    if (!post) {
      return;
    }

    var blocks = Array.prototype.slice.call(post.querySelectorAll("pre"));
    blocks.forEach(function (pre) {
      if (pre.closest(".code-copy-host") || pre.closest(".code-copy-wrap")) {
        return;
      }
      addButton(pre);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
