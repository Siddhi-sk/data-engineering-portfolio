// ---------- Typing effect ----------
const words = [
  "Data Engineer",
  "PySpark Developer",
  "AWS & Azure Data Pipelines",
  "Databricks & Delta Lake"
];
const typingEl = document.getElementById("typing");
let w = 0, c = 0, deleting = false;

function type() {
  const word = words[w];
  typingEl.textContent = deleting ? word.slice(0, c--) : word.slice(0, c++);

  let speed = deleting ? 50 : 100;
  if (!deleting && c > word.length) { deleting = true; speed = 1400; }
  else if (deleting && c < 0) { deleting = false; w = (w + 1) % words.length; c = 0; speed = 300; }
  setTimeout(type, speed);
}
type();

// ---------- Scroll handlers (navbar, progress bar, back-to-top, scroll-spy) ----------
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progress");
const backTop = document.getElementById("back-top");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });
  // Achievements has no nav link, so keep "Projects" highlighted there
  if (current === "achievements") current = "projects";
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

function onScroll() {
  const y = window.scrollY;

  // Glass navbar
  navbar.classList.toggle("bg-navy-900/80", y > 40);
  navbar.classList.toggle("backdrop-blur-md", y > 40);
  navbar.classList.toggle("shadow-lg", y > 40);

  // Progress bar
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";

  // Back to top
  backTop.classList.toggle("visible", y > 600);

  updateActiveLink();
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

function setMenu(open) {
  mobileMenu.classList.toggle("hidden", !open);
  menuBtn.innerHTML = open ? "&#10005;" : "&#9776;";
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => setMenu(mobileMenu.classList.contains("hidden")));
mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// Close when tapping outside the menu, or pressing Esc
document.addEventListener("click", (e) => {
  if (!mobileMenu.classList.contains("hidden") &&
      !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
    setMenu(false);
  }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// ---------- Scroll reveal animation ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ---------- Count-up numbers ----------
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const duration = 1800;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);           // ease-out
    const value = target * eased;
    el.textContent = decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-IN");
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));

// ---------- Cursor glow (desktop only) ----------
const glow = document.getElementById("cursor-glow");
if (window.matchMedia("(hover: hover)").matches) {
  window.addEventListener("mousemove", (e) => {
    glow.style.transform = "translate(" + e.clientX + "px, " + e.clientY + "px)";
    glow.classList.add("active");
  });
  document.addEventListener("mouseleave", () => glow.classList.remove("active"));
}

// ---------- Contact form ----------
// OPTIONAL: paste your Formspree URL here (looks like "https://formspree.io/f/abcdwxyz").
// Leave it empty ("") to open the visitor's email app instead.
const FORMSPREE_URL = "";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  // Option A: send through Formspree (messages arrive in your inbox)
  if (FORMSPREE_URL) {
    formStatus.textContent = "Sending...";
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });
      if (res.ok) {
        formStatus.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
      } else {
        formStatus.textContent = "Sorry, something went wrong. Please email me directly.";
      }
    } catch (err) {
      formStatus.textContent = "Network error. Please email me directly.";
    }
    return;
  }

  // Option B (default): open the visitor's email app with the message filled in
  const subject = encodeURIComponent("Portfolio enquiry from " + name);
  const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
  window.location.href =
    "mailto:siddhi.kshirsagar2303@gmail.com?subject=" + subject + "&body=" + body;

  formStatus.textContent = "Opening your email app to send the message...";
  contactForm.reset();
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();