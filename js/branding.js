const brandingProjectsContainer = document.querySelector("#branding-projects");

function renderBrandingProjects() {
  if (!brandingProjectsContainer || !Array.isArray(brandingProjects)) {
    return;
  }

  brandingProjectsContainer.innerHTML = brandingProjects
    .map(
      (project) => `
        <article class="branding-card">
          <button class="branding-card__head">
            <span>${project.number}</span>
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <img src="${project.cover.src}" alt="${project.cover.alt}">
          </button>
          <div class="branding-card__content">
            <div class="branding-card__gallery">
              ${project.gallery
                .map((image) => `<img src="${image.src}" alt="${image.alt}">`)
                .join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function initBrandingAccordion() {
  const brandingCards = document.querySelectorAll(".branding-card");

  brandingCards.forEach((card) => {
    const button = card.querySelector(".branding-card__head");
    const content = card.querySelector(".branding-card__content");
    const images = card.querySelectorAll(".branding-card__gallery img");

    button.addEventListener("click", () => {
      const isOpen = card.classList.contains("is-open");

      brandingCards.forEach((item) => {
        const itemContent = item.querySelector(".branding-card__content");

        item.classList.remove("is-open");
        itemContent.style.height = 0;
      });

      if (!isOpen) {
        card.classList.add("is-open");
        content.style.height = content.scrollHeight + "px";

        if (typeof gsap !== "undefined") {
          gsap.fromTo(
            images,
            {
              opacity: 0,
              y: 60,
              scale: 0.96
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out"
            }
          );
        }
      }
    });
  });
}

renderBrandingProjects();
initBrandingAccordion();
