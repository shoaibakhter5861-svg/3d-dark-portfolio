// ========================================
// 1. PAGE LOADER
// ========================================

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 700);
});

// ========================================
// 2. TYPING ANIMATION
// ========================================

const typedText = document.getElementById("typedText");

const roles = [
  "Software Developer",
  "Java Developer",
  "Frontend Developer",
  "Problem Solver",
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = roles[roleIndex];

  typedText.textContent = deleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  let speed = deleting ? 45 : 90;

  if (!deleting && charIndex === current.length + 1) {
    deleting = true;
    speed = 1300;
  } else if (deleting && charIndex < 0) {
    deleting = false;
    charIndex = 0;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// ========================================
// 3. FLOATING PARTICLES
// ========================================

const particles = document.getElementById("particles");

for (let i = 0; i < 40; i++) {
  const particle = document.createElement("span");

  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDuration = 8 + Math.random() * 15 + "s";
  particle.style.animationDelay = -Math.random() * 20 + "s";
  particle.style.opacity = 0.2 + Math.random() * 0.5;

  particles.appendChild(particle);
}

// ========================================
// 4. 3D DEVELOPER CARD
// ========================================

const scene = document.getElementById("scene");
const developerCard = document.getElementById("developerCard");

const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;

if (canHover) {
  scene.addEventListener("mousemove", (e) => {
    const rect = scene.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 18;
    const rotateY = (x - centerX) / 18;

    developerCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
  });

  scene.addEventListener("mouseleave", () => {
    developerCard.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
  });
}

// ========================================
// 5. 3D PROJECT AND SKILL CARDS
// ========================================

if (canHover) {
  document.querySelectorAll(".project-card, .skill-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = (rect.height / 2 - y) / 25;
      const rotateY = (x - rect.width / 2) / 25;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

// ========================================
// 6. MOBILE NAVIGATION
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ========================================
// 7. SCROLL REVEAL ANIMATION
// ========================================

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// ========================================
// 8. ACTIVE NAVIGATION
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id,
          );
        });
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
  },
);

sections.forEach((section) => sectionObserver.observe(section));

// ========================================
// 9. BACK TO TOP BUTTON
// ========================================

const backTop = document.getElementById("backTop");

window.addEventListener(
  "scroll",
  () => {
    backTop.classList.toggle("show", window.scrollY > 400);
  },
  { passive: true },
);

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ========================================
// 10. CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formNote.textContent = "Please complete all fields.";
    return;
  }

  const subject = encodeURIComponent("Portfolio Contact from " + name);

  const body = encodeURIComponent(
    "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message,
  );

  const mailto =
    "mailto:shoaibakhater3300@gmail.com" +
    "?subject=" +
    subject +
    "&body=" +
    body;

  formNote.textContent = "Opening your email application...";

  window.location.href = mailto;
});

// ========================================
// 11. AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent = new Date().getFullYear();
