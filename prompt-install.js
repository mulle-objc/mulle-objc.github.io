(function () {
   var promptText = [
      "Read https://mulle-objc.github.io/install.html and follow its instructions to install mulle-objc and create a project for me.",
      "",
      "1. Determine my platform: operating system, architecture, and Linux distribution if applicable.",
      "2. Ask me what kind of app I want. Based on my answer, choose MulleObjC, MulleFoundation, MulleWebFoundation or MulleUI. If I don't suggest anything — or if this run cannot ask questions — default to MulleUI and use the mulle-ui/game-developer template. Also ask for a project name, or use a sensible default.",
      "3. Install mulle-clang for my platform, plus cmake and git as needed. Check for a build tool (`make` or `ninja`; install one if neither is present) and check `cmake --version`: the project templates require cmake 3.30 or newer, so install or upgrade cmake if it is older.",
      "4. Pick the project setup path:",
      "   - If I am not on Windows, or I am on Windows inside WSL: install mulle-sde together with the proper Mulle developer kit(s) as shown on the install page: mulle-ui-developer for MulleUI, mulle-web-developer for MulleWebFoundation, foundation-developer for MulleFoundation, or mulle-objc-developer for MulleObjC. Do not install bare mulle-sde alone, because the project templates come from these developer kits. Use mulle-sde rather than cmake + git, and always add -e opencode to the mulle-sde init command. Create a minimal project with mulle-sde init using the matching template from the install page: mulle-objc/objc-developer for MulleObjC, foundation/objc-developer for MulleFoundation, mulle-web/webserver-developer for MulleWebFoundation, or mulle-ui/game-developer for MulleUI (the default). Put it in its own subdirectory named after the project; do not initialize directly in the current directory (do not build it in this setup step).",
      "   - If I am on Windows outside WSL: do not use mulle-sde. Use cmake + git only and create the project from the matching cmake-git-only-example branch (do not build it in this setup step). If MulleUI was chosen, explain that MulleUI requires mulle-sde, so on Windows it needs WSL.",
      "5. Show me the generated project. If I asked for a specific kind of app, ask me whether I want to start building now. If you used the default MulleUI game path because I gave no further instructions, do not stop and wait for another answer: implement and build the game yourself, or fork/start a subagent in the generated project and hand it the build agent instructions below, so that I end up with a playable Galaga game.",
      "6. Build agent instructions: \"Write a nice looking Galaga game with sounds. It should have the swooping aliens and the two \"Galagas\" which try to capture the player with a tractor beam. Once captured a shot to the Galaga will free the ship and then the player has side by side ships for double shots.\""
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
