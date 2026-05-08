const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
);
revealItems.forEach((item) => observer.observe(item));
const signupForm = document.querySelector(".signup-form");
signupForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = signupForm.querySelector("input");
  const button = signupForm.querySelector("button");
  if (!input || !button) return;
  const email = input.value.trim();
  if (!email) return;
  const subject = encodeURIComponent("New Some Filmmakers supporter");
  const body = encodeURIComponent(`Hi Lego,\n\nI want to support Some Filmmakers.\n\nMy email: ${email}\n\nPlease keep me updated.\n`);
  window.location.href = `mailto:legospidernaan2@gmail.com?subject=${subject}&body=${body}`;
  button.textContent = "Email Ready";
  input.value = "";
});
