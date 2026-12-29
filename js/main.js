const phoneNumber = "YOUR_WHATSAPP_NUMBER";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  const loader = document.querySelector(".page-loader");
  window.addEventListener("load", () => setTimeout(() => loader.classList.add("loaded"), 350));

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.classList.toggle("active");
    navLinks.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-link")];
  const setActive = () => {
    let current = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 180) current = section.id;
    });
    navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === "#" + current));
  };
  window.addEventListener("scroll", setActive, { passive:true });
  setActive();

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.querySelector(".scroll-progress").style.width = (max ? window.scrollY / max * 100 : 0) + "%";
  }, { passive:true });

  document.querySelectorAll(".tech-card").forEach(card => card.addEventListener("click", () => {
    document.querySelectorAll(".tech-card").forEach(item => item.classList.remove("active"));
    card.classList.add("active");
  }));

  const form = document.getElementById("contact-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    const fields = ["name","email","subject","message"].map(id => document.getElementById(id));
    fields.forEach(field => {
      const wrapper = field.closest(".field");
      const error = wrapper.querySelector(".error");
      wrapper.classList.remove("invalid");
      error.textContent = "";
      if (!field.value.trim()) {
        error.textContent = "This field is required.";
        wrapper.classList.add("invalid");
        valid = false;
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        error.textContent = "Enter a valid email address.";
        wrapper.classList.add("invalid");
        valid = false;
      }
    });
    if (!valid) return;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const whatsappMessage =
      `Hello NEXORA AI,\n\n` +
      `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n` +
      `Project Message:\n${message}\n\nSent from the NEXORA AI website.`;
    const phone = phoneNumber === "YOUR_WHATSAPP_NUMBER" ? "" : phoneNumber.replace(/\D/g, "");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  if (!matchMedia("(pointer: coarse)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".tilt-card").forEach(card => {
      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -7}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => card.style.transform = "");
    });
  }
});
