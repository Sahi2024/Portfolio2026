const items = document.querySelectorAll(".illustration-item");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightboxImg");
const lightboxClose = document.querySelector("#lightboxClose");

items.forEach((item) => {
  item.addEventListener("click", () => {
    const imgSrc = item.dataset.img;

    lightboxImg.src = imgSrc;
    lightbox.classList.add("is-open");
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("is-open");
  lightboxImg.src = "";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  }
});