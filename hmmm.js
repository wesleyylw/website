const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

const places = [...document.querySelectorAll(".place-card")];
const surpriseButton = document.querySelector("#surprise-button");
const pickMessage = document.querySelector("#pick-message");

surpriseButton?.addEventListener("click", () => {
  places.forEach((place) => place.classList.remove("is-picked"));
  const pick = places[Math.floor(Math.random() * places.length)];
  if (!pick) return;

  pick.classList.add("is-picked");
  const name = pick.querySelector("h3")?.textContent;
  pickMessage.textContent = name ? `Your next slow escape: ${name}.` : "";
  pick.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

const newsletterForm = document.querySelector("#newsletter-form");
const formMessage = document.querySelector("#form-message");

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;

  const emailInput = newsletterForm.querySelector('input[type="email"]');
  if (!(emailInput instanceof HTMLInputElement)) return;

  formMessage.textContent = "Thanks for trying it! This demo doesn't send or store email addresses.";
  newsletterForm.reset();
});