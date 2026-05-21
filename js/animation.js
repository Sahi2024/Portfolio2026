/* =========================
   GSAP + ScrollTrigger
========================= */

gsap.registerPlugin(ScrollTrigger);


/* =========================
   HERO ANIMATION
========================= */

const heroTimeline = gsap.timeline({
  defaults: {
    ease: "power4.out"
  }
});

heroTimeline
  .set(".hero-char", {
    opacity: 0,
    scale: 0.7,
    rotate: -12,
    filter: "blur(8px)"
  })

  .set(".hero-o-bichi", {
    scale: 0,
    opacity: 0,
    rotate: -25
  })

  .set(".floating-bichi", {
    opacity: 0,
    scale: 0.7
  })

  .to(".hero-char", {
    opacity: 1,
    scale: 1,
    rotate: 0,
    filter: "blur(0px)",
    duration: 0.75,
    stagger: {
      each: 0.09,
      from: "random"
    }
  })

  .to(".floating-bichi", {
    opacity: 1,
    scale: 1,
    duration: 0.6,
    stagger: 0.15
  }, "-=0.4")

  .to(".hero-char--o .hero-letter", {
    opacity: 0,
    scale: 0.4,
    duration: 0.25,
    stagger: 0.08
  }, "-=0.25")

  .to(".hero-o-bichi", {
    opacity: 1,
    scale: 1,
    rotate: 0,
    duration: 0.55,
    stagger: 0.12
  }, "-=0.1")

  .to(".hero-o-bichi", {
    opacity: 0,
    scale: 0.2,
    rotate: 25,
    duration: 0.45,
    stagger: 0.1
  }, "+=0.35")

  .to(".hero-char--o .hero-letter", {
    opacity: 1,
    scale: 1,
    duration: 0.45,
    stagger: 0.08
  }, "-=0.25");

 /* =========================
   INTRO SPECIAL ANIMATION
========================= */

const introSection = document.querySelector(".intro");

if (introSection && typeof ScrollTrigger !== "undefined") {
  const introTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".intro",
      start: "top 55%",
      toggleActions: "play none none reverse"
    }
  });

  introTl
    .to(".intro-draw__line path", {
      strokeDashoffset: 0,
      duration: 1,
      ease: "power2.inOut"
    })

    .to(".intro-draw__line path", {
      opacity: 0,
      duration: 0.45,
      ease: "power2.out"
    }, "+=0.15")

    .to(".intro-draw__bichi", {
      opacity: 1,
      scale: 1,
      rotate: 360,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.35")

    .to(".intro-twist", {
      color: "#f08d4e",
      duration: 0.45,
      stagger: 0.15,
      ease: "power2.out"
    }, "-=0.4")

    .to(".intro-twist", {
      color: "#111111",
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.inOut"
    }, "-=0.1")

    .from(".intro-image-word span", {
      y: 80,
      opacity: 0,
      rotate: 0,
      duration: 0.55,
      stagger: 0.07,
      ease: "back.out(1.5)"
    }, "-=0.15")

    .to(".intro-image-bichi", {
      opacity: 1,
      scale: 1,
      rotate: 360,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.05");

  gsap.to(".intro-draw__bichi", {
    rotate: 8,
    y: -6,
    duration: 1.4,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 1.5
  });

  gsap.to(".intro-image-bichi", {
    rotate: -8,
    y: -6,
    duration: 1.5,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 2
  });
}

/* =========================
   PROJECTS HORIZONTAL SCROLL
========================= */

const projectsSection = document.querySelector(".projects");
const projectsTrack = document.querySelector(".projects__track");

if (projectsSection && projectsTrack) {

  const getScrollDistance = () => {
    return projectsTrack.scrollWidth - window.innerWidth;
  };

  gsap.to(projectsTrack, {
    x: () => -getScrollDistance(),
    ease: "none",

    scrollTrigger: {
      trigger: projectsSection,
      start: "top top",
      end: () => "+=" + getScrollDistance(),
      scrub: 1,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: false
    }
  });

}


/* =========================
   DRAW MODAL / SOL
========================= */
/* DRAW MODAL / SOL */

const openDraw = document.querySelector("#openDraw");
const closeDraw = document.querySelector("#closeDraw");
const clearDraw = document.querySelector("#clearDraw");
const drawModal = document.querySelector("#drawModal");
const canvas = document.querySelector("#drawCanvas");
const colorDots = document.querySelectorAll(".color-dot");

if (openDraw && closeDraw && clearDraw && drawModal && canvas) {
  const ctx = canvas.getContext("2d");
  let isDrawing = false;
  let currentColor = "#111111";

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = currentColor;
  }

  openDraw.addEventListener("click", () => {
    drawModal.classList.add("is-open");
    setTimeout(resizeCanvas, 50);
  });

  closeDraw.addEventListener("click", () => {
    drawModal.classList.remove("is-open");
  });

  clearDraw.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  colorDots.forEach((dot) => {
    dot.style.backgroundColor = dot.dataset.color;

    dot.addEventListener("click", () => {
      currentColor = dot.dataset.color;
      ctx.strokeStyle = currentColor;

      colorDots.forEach((item) => item.classList.remove("active"));
      dot.classList.add("active");
    });
  });

  canvas.addEventListener("mousedown", (e) => {
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  });

  canvas.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
  });

  canvas.addEventListener("mouseup", () => {
    isDrawing = false;
  });

  canvas.addEventListener("mouseleave", () => {
    isDrawing = false;
  });
}