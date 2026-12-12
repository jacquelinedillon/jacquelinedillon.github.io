"use strict";

function setCurrentYear() {
  const year = document.querySelector("#current-year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

function initialiseNavigation() {
  const toggle = document.querySelector(".site-nav__toggle");
  const list = document.querySelector("#site-nav-list");

  if (!toggle || !list) {
    return;
  }

  function closeNavigation() {
    list.classList.remove("site-nav__list--open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = list.classList.toggle("site-nav__list--open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  list.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeNavigation();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && list.classList.contains("site-nav__list--open")) {
      closeNavigation();
      toggle.focus();
    }
  });
}

function initialiseGallery() {
  const viewer = document.querySelector("#photo-viewer");
  const viewerImage = document.querySelector("#photo-viewer-image");
  const viewerCaption = document.querySelector("#photo-viewer-caption");
  const openButtons = [...document.querySelectorAll("[data-gallery-open]")];

  if (!viewer || !viewerImage || !viewerCaption || openButtons.length === 0) {
    return;
  }

  const closeButton = viewer.querySelector("[data-viewer-close]");
  const previousButton = viewer.querySelector("[data-viewer-previous]");
  const nextButton = viewer.querySelector("[data-viewer-next]");
  let currentIndex = 0;
  let previouslyFocusedElement = null;

  function getPhoto(button) {
    const figure = button.closest(".gallery__item");
    const image = button.querySelector("img");
    const caption = figure?.querySelector("figcaption")?.textContent.trim() ?? "";

    return { image, caption };
  }

  function showPhoto(index) {
    currentIndex = (index + openButtons.length) % openButtons.length;
    const { image, caption } = getPhoto(openButtons[currentIndex]);

    if (!image) {
      return;
    }

    viewerImage.src = image.currentSrc || image.src;
    viewerImage.alt = image.alt;
    viewerCaption.textContent = caption;
  }

  function openViewer(index, trigger) {
    previouslyFocusedElement = trigger;
    showPhoto(index);

    if (typeof viewer.showModal === "function") {
      viewer.showModal();
    } else {
      viewer.setAttribute("open", "");
    }

    document.body.style.overflow = "hidden";
    closeButton?.focus();
  }

  function closeViewer() {
    if (viewer.open && typeof viewer.close === "function") {
      viewer.close();
    } else {
      viewer.removeAttribute("open");
      restorePageState();
    }
  }

  function restorePageState() {
    document.body.style.overflow = "";
    previouslyFocusedElement?.focus();
  }

  openButtons.forEach((button, index) => {
    button.addEventListener("click", () => openViewer(index, button));
  });

  closeButton?.addEventListener("click", closeViewer);
  previousButton?.addEventListener("click", () => showPhoto(currentIndex - 1));
  nextButton?.addEventListener("click", () => showPhoto(currentIndex + 1));

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
      closeViewer();
    }
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showPhoto(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showPhoto(currentIndex + 1);
    }
  });

  viewer.addEventListener("close", restorePageState);
}

setCurrentYear();
initialiseNavigation();
initialiseGallery();
