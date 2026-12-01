(function (Drupal, once) {
  Drupal.behaviors.cosmos_toggleViewDisplay = {
    attach: function (context, settings) {
      // Views display switch buttons
      const buttons = once("switch-display", "button.switch-display", context);

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          // Remove active class from other buttons
          buttons.forEach(
            (b) =>
              b.classList.contains("active") && b.classList.remove("active"),
          );
          button.classList.add("active");
          const target = button.getAttribute("data-target");

          // Hide all displays first
          const displays = document.querySelectorAll(".view-display");
          displays.forEach((d) => d.classList.remove("active"));
          displays.forEach((d) => d.classList.add("hidden"));

          const current_display = document.querySelector(
            '.view-display[data-display="' + target + '"]',
          );

          // Show target display
          current_display.classList.add("active");
          current_display.classList.remove("hidden");

          // Add a data attribute to the main content wrapper so we can check
          // This value when the ajax pager reloads the view.
          const view_wrapper = document.querySelectorAll(
            ".main-content-wrapper",
          );
          view_wrapper.forEach((vw) =>
            vw.setAttribute("data-show-display", target),
          );
        });
      });

      /*
       * Make sure the right display is open after using the pager
       * We need to apply this to the main content wrapper so the attribute
       * will perist after the view has ben replaced via ajax
       */
      const current_display_label = document
        .querySelector(".main-content-wrapper")
        .getAttribute("data-show-display");
      if (
        typeof current_display_label !== "undefined" &&
        current_display_label !== null
      ) {
        const all_displays = document.querySelectorAll(".view-display");
        all_displays.forEach((d) => d.classList.remove("active"));
        all_displays.forEach((d) => d.classList.add("hidden"));

        current_display = document.querySelector(
          '.view-display[data-display="' + current_display_label + '"]',
        );

        current_display.classList.add("active");
        current_display.classList.remove("hidden");

        // Make sure the right button is highlighted
        buttons.forEach((b) => b.classList.remove("active"));
        buttons.forEach(
          (b) =>
            b.getAttribute("data-target") ===
              current_display.getAttribute("data-display") &&
            b.classList.add("active"),
        );
      }
    },
  };
})(Drupal, once);
