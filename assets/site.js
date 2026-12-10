const menuControl = document.querySelector("#menu");
const menu = document.querySelector("#navigation");
const photoPreview = document.querySelector(".lab-life-preview");

function closeMenu() {
  menu.removeAttribute("data-open");
  menuControl.setAttribute("aria-expanded", "false");
}
menuControl.addEventListener("click", () => {
  if (menu.hasAttribute("data-open")) {
    closeMenu();
  } else {
    menu.setAttribute("data-open", "");
    menuControl.setAttribute("aria-expanded", "true");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !photoPreview?.open && menu.hasAttribute("data-open")) {
    closeMenu();
    menuControl.focus();
  }
});

if (photoPreview) {
  const caption = photoPreview.querySelector("figcaption");
  const image = new Image();
  image.alt = "";
  caption.before(image);

  document.querySelectorAll(".lab-life-photo").forEach((photo) => {
    photo.addEventListener("click", () => {
      image.src = photo.querySelector("img").src;
      caption.textContent = photo.querySelector(".lab-life-caption").textContent;
      photo.focus({ preventScroll: true });
      photoPreview.showModal();
    });
  });

  photoPreview.addEventListener("click", (event) => {
    if (event.target === photoPreview) photoPreview.close();
  });
}
