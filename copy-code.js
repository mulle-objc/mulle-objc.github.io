(function () {
   var blocks = document.querySelectorAll("pre > code");
   if (!blocks.length) return;

   function snippetText(code) {
      var commands = code.querySelectorAll(".cmd");
      if (commands.length) {
         var lines = [];
         for (var i = 0; i < commands.length; i++) {
            lines.push(commands[i].textContent.replace(/\s+$/, ""));
         }
         return lines.join("\n");
      }
      return code.textContent.trim();
   }

   function feedback(button, message) {
      if (button.dataset.label === undefined) {
         button.dataset.label = button.textContent;
      }
      button.textContent = message;
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(function () {
         button.textContent = button.dataset.label;
      }, 2000);
   }

   function fallbackCopy(button, text) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      feedback(button, ok ? "copied!" : "copy failed");
   }

   function copy(button, text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
         navigator.clipboard.writeText(text).then(function () {
            feedback(button, "copied!");
         }, function () {
            fallbackCopy(button, text);
         });
      } else {
         fallbackCopy(button, text);
      }
   }

   Array.prototype.forEach.call(blocks, function (code) {
      var pre = code.parentNode;
      if (pre.parentNode && pre.parentNode.className === "code-block") return;

      var wrapper = document.createElement("div");
      wrapper.className = "code-block";
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy-code-btn";
      button.textContent = "copy";
      button.title = "Copy to clipboard";
      button.setAttribute("aria-label", "Copy code to clipboard");
      button.addEventListener("click", function () {
         copy(button, snippetText(code));
      });
      wrapper.appendChild(button);
   });
})();
