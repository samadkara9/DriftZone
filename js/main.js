
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  function closeMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

  }

  // GAME PLAYER FULLSCREEN
  const fullscreenButton =
    document.getElementById("fullscreenButton");

  const gameScreen =
    document.getElementById("gameScreen");

  function updateFullscreenButton() {
    if (!fullscreenButton) return;

    const isFullscreen = document.fullscreenElement === gameScreen;

    fullscreenButton.innerHTML = isFullscreen
      ? "<span>⛶</span> Exit Fullscreen"
      : "<span>⛶</span> Fullscreen";

    fullscreenButton.setAttribute(
      "aria-label",
      isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
    );
  }

  if (fullscreenButton && gameScreen) {

    fullscreenButton.addEventListener("click", async function () {

      try {

        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else if (gameScreen.requestFullscreen) {
          await gameScreen.requestFullscreen();
        }

      } catch (error) {
        console.error("Fullscreen is unavailable:", error);
      }

    });

    document.addEventListener(
      "fullscreenchange",
      updateFullscreenButton
    );

  }

  // AUTOMATIC COPYRIGHT YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
