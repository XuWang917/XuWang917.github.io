(() => {
  const initializePublicationVideos = () => {
    const videos = document.querySelectorAll(".publication-media video");

    if (!videos.length) return;

    const hoverPreview = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (hoverPreview) {
      videos.forEach((video) => {
        video.controls = false;
        video.addEventListener("pointerenter", (event) => {
          video.controls = true;
          if (event.pointerType === "mouse" && !document.hidden) {
            video.play().catch(() => {});
          }
        });
        video.addEventListener("pointerleave", (event) => {
          if (event.pointerType !== "mouse" || document.fullscreenElement) return;
          video.pause();
          video.controls = video.matches(":focus-visible");
        });
        video.addEventListener("focus", () => {
          video.controls = true;
        });
        video.addEventListener("blur", () => {
          if (!video.matches(":hover")) {
            video.pause();
            video.controls = false;
          }
        });
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) videos.forEach((video) => video.pause());
    });
  };

  const initializePublicationCards = () => {
    const cards = document.querySelectorAll("[data-publication-card]");

    cards.forEach((card) => {
      const details = card.querySelector(".publication-details");

      if (!details) return;

      const setExpanded = (expanded) => {
        card.classList.toggle("is-expanded", expanded);
        card.setAttribute("aria-expanded", String(expanded));
        details.setAttribute("aria-hidden", String(!expanded));
      };

      const toggle = () => {
        setExpanded(card.getAttribute("aria-expanded") !== "true");
      };

      card.addEventListener("click", (event) => {
        if (
          event.target.closest(
            "a, video, .publication-details"
          )
        ) {
          return;
        }
        toggle();
      });

      card.addEventListener("keydown", (event) => {
        if (event.target !== card || !["Enter", " "].includes(event.key)) {
          return;
        }
        event.preventDefault();
        toggle();
      });
    });
  };

  const initializeSectionNavigation = () => {
    const toggle = document.querySelector(".homepage-nav-toggle");
    const menu = document.getElementById("home-section-links");
    if (!toggle || !menu) return;

    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    const closeMenu = () => toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", String(!isOpen()));
    });
    document.addEventListener("click", (event) => {
      if (isOpen() && !toggle.contains(event.target)) closeMenu();
    });
    document.addEventListener("focusin", (event) => {
      if (isOpen() && !menu.contains(event.target) && event.target !== toggle) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        closeMenu();
        toggle.focus();
      }
    });
    window.matchMedia("(max-width: 700px)").addEventListener("change", closeMenu);

    const sections = Array.from(menu.querySelectorAll("a"), (link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    })).filter(({ section }) => section);
    if (!sections.length) return;

    const root = document.documentElement;
    let currentLink;
    const updateActiveSection = () => {
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop);
      const remaining = root.scrollHeight - root.clientHeight - window.scrollY;
      // Move the reading line down in the last half-screen so short sections
      // can become current even when their headings cannot reach the masthead.
      const marker = Math.max(offset, root.clientHeight - 2 * remaining);
      let active = sections[0];

      if (window.scrollY <= 0) {
        if (remaining <= 1) {
          active = sections.find(({ link }) => link.hash === window.location.hash) || active;
        }
      } else {
        for (const item of sections) {
          const top = item.section.getBoundingClientRect().top;
          if (top > marker + 1) break;
          active = item;
          // Prefer an explicit jump when several links land at the same position.
          if (item.link.hash === window.location.hash && top >= offset - 1) break;
        }
      }

      if (currentLink === active.link) return;
      currentLink?.removeAttribute("aria-current");
      currentLink = active.link;
      currentLink.setAttribute("aria-current", "location");
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("load", updateActiveSection);
    updateActiveSection();
  };

  const initializeAcademicHome = () => {
    initializePublicationVideos();
    initializePublicationCards();
    initializeSectionNavigation();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAcademicHome);
  } else {
    initializeAcademicHome();
  }
})();
