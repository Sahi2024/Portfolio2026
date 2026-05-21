const aboutTitle = document.querySelector(".about-hero h1");
const aboutParagraphs = document.querySelectorAll(".about-text p");
const aboutContact = document.querySelector(".about-contact");

if (typeof gsap !== "undefined") {
  gsap.from(aboutTitle, {
    opacity: 0,
    y: 80,
    filter: "blur(8px)",
    duration: 1,
    ease: "power3.out"
  });

  gsap.from(aboutParagraphs, {
    opacity: 0,
    y: 60,
    duration: 0.8,
    stagger: 0.18,
    ease: "power3.out",
    delay: 0.35
  });

  gsap.from(aboutContact, {
    opacity: 0,
    x: 60,
    duration: 0.8,
    ease: "power3.out",
    delay: 0.7
  });
}