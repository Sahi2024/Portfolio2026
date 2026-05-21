const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    formMessage.textContent = "Gracias por tu mensaje. Esto es una simulación para la entrega.";

    contactForm.reset();
  });
}