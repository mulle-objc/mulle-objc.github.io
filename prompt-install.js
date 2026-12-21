(function () {
   var promptText = [
      "Read https://mulle-objc.github.io/install.html and follow its instructions to install mulle-objc and create a project for me.",
      "",
      "1. Determine my platform: operating system, architecture, and Linux distribution if applicable.",
      "2. Install mulle-clang for my platform, plus cmake and git as needed.",
      "3. Ask me what kind of app I want. Based on my answer, choose MulleObjC, MulleFoundation, MulleWebFoundation or MulleUI. When in doubt, pick MulleUI.",
      "4. Pick the project setup path:",
      "   - If I am not on Windows, or I am on Windows inside WSL: install mulle-sde together with the proper Mulle developer kit(s) as shown on the install page: mulle-ui-developer for MulleUI, mulle-web-developer for MulleWebFoundation, foundation-developer for MulleFoundation, or mulle-objc-developer for MulleObjC. Do not install bare mulle-sde alone, because the project templates come from these developer kits. Use mulle-sde rather than cmake + git, and always add -e opencode to the mulle-sde init command. Create the demo project with mulle-sde init (do not build it yet).",
      "   - If I am on Windows outside WSL: do not use mulle-sde. Use cmake + git only and create the project from the matching cmake-git-only-example branch (do not build it yet). If MulleUI was chosen, explain that MulleUI requires mulle-sde, so on Windows it needs WSL.",
      "5. Show me the generated project and ask me whether I want to start building now."
   ].join("\n");

   var buttons = document.querySelectorAll("[data-prompt-install]");
   if (!buttons.length) return;

   function feedback(button, message) {
      if (button.dataset.label === undefined) {
         button.dataset.label = button.textContent;
      }
      button.textContent = message;
      window.clearTimeout(button._promptTimer);
      button._promptTimer = window.setTimeout(function () {
         button.textContent = button.dataset.label;
      }, 2000);
   }

   function fallbackCopy(button) {
      var area = document.createElement("textarea");
      area.value = promptText;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      feedback(button, ok ? "copied!" : "copy failed");
   }

   Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener("click", function () {
         if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(promptText).then(function () {
               feedback(button, "copied!");
            }, function () {
               fallbackCopy(button);
            });
         } else {
            fallbackCopy(button);
         }
      });
   });
})();
