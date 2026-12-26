// Navigation mobile : le bouton ouvre ou ferme les liens.
const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
});

// Mode sombre avec mémorisation facultative dans le navigateur.
const themeToggle = document.querySelector("#themeToggle");

function setTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.setAttribute("aria-label", isDark ? "Activer le mode clair" : "Activer le mode sombre");
}

try {
  setTheme(localStorage.getItem("esef-theme") === "dark");
} catch (error) {
  setTheme(false);
}

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-theme");
  setTheme(isDark);
  try {
    localStorage.setItem("esef-theme", isDark ? "dark" : "light");
  } catch (error) {
    // Le thème reste actif pour la session, même si le navigateur bloque le stockage.
  }
});

// Filtrage des actualités par catégorie.
const filterButtons = document.querySelectorAll(".filter-button");
const newsCards = document.querySelectorAll(".news-card");
const filterEmpty = document.querySelector("#filterEmpty");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });

    newsCards.forEach((card) => {
      const isVisible = category === "all" || card.dataset.category === category;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    filterEmpty.hidden = visibleCount > 0;
  });
});

// Affichage et masquage des mots de passe.
document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.password);
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.textContent = showPassword ? "Masquer" : "Afficher";
    button.setAttribute("aria-label", showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe");
  });
});

// Validateur simple qui affiche l'erreur près du champ concerné.
function showFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(`${inputId}Error`);
  input.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
}

function clearRegistrationErrors() {
  ["fullName", "birthDate", "studentEmail", "phone", "program", "level", "password", "confirmPassword"].forEach((id) => {
    showFieldError(id, "");
  });
  document.querySelector("#consentError").textContent = "";
}

function validateRegistration() {
  clearRegistrationErrors();
  let valid = true;
  let firstInvalid = null;
  const get = (id) => document.getElementById(id);
  const fail = (id, message) => {
    showFieldError(id, message);
    valid = false;
    if (!firstInvalid) firstInvalid = get(id);
  };

  const fullName = get("fullName").value.trim();
  const birthDate = get("birthDate").value;
  const email = get("studentEmail");
  const phone = get("phone").value.trim();
  const password = get("password").value;
  const confirmPassword = get("confirmPassword").value;

  if (fullName.length < 3) fail("fullName", "Saisissez un nom d'au moins 3 caractères.");

  if (!birthDate) {
    fail("birthDate", "Veuillez saisir votre date de naissance.");
  } else if (new Date(`${birthDate}T00:00:00`) > new Date()) {
    fail("birthDate", "La date ne peut pas être dans le futur.");
  }

  if (!email.value.trim() || !email.validity.valid) {
    fail("studentEmail", "Saisissez une adresse e-mail valide.");
  }

  if (!/^[+()\d\s.-]{8,20}$/.test(phone) || phone.replace(/\D/g, "").length < 8) {
    fail("phone", "Saisissez un numéro contenant au moins 8 chiffres.");
  }

  if (!get("program").value) fail("program", "Choisissez une filière.");
  if (!get("level").value) fail("level", "Choisissez votre niveau d'études.");

  if (password.length < 8 || !/[A-ZÀ-ÖØ-Þ]/.test(password) || !/[a-zà-öø-ÿ]/.test(password) || !/\d/.test(password)) {
    fail("password", "Utilisez 8 caractères minimum, avec majuscule, minuscule et chiffre.");
  }

  if (!confirmPassword || confirmPassword !== password) {
    fail("confirmPassword", "Les deux mots de passe doivent être identiques.");
  }

  if (!get("consent").checked) {
    document.querySelector("#consentError").textContent = "Veuillez confirmer qu'il s'agit d'une démonstration.";
    valid = false;
    if (!firstInvalid) firstInvalid = get("consent");
  }

  if (firstInvalid) firstInvalid.focus();
  return valid;
}

const registrationForm = document.querySelector("#registrationForm");
const registrationStatus = document.querySelector("#registrationStatus");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  registrationStatus.classList.remove("error");

  if (!validateRegistration()) {
    registrationStatus.textContent = "Vérifiez les champs signalés puis réessayez.";
    registrationStatus.classList.add("error");
    return;
  }

  const firstName = document.querySelector("#fullName").value.trim().split(/\s+/)[0];
  registrationStatus.textContent = `Merci ${firstName} ! Les champs sont valides. Ceci est une simulation : aucune donnée n'a été envoyée.`;
  registrationForm.reset();
  clearRegistrationErrors();
});

// Le formulaire de contact vérifie les champs, mais n'envoie rien au serveur.
const contactForm = document.querySelector("#contactForm");
const contactStatus = document.querySelector("#contactStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactStatus.classList.remove("error");

  if (!contactForm.checkValidity()) {
    contactStatus.textContent = "Vérifiez le nom, l'adresse e-mail et le message (10 caractères minimum).";
    contactStatus.classList.add("error");
    contactForm.reportValidity();
    return;
  }

  contactStatus.textContent = "Merci ! Le formulaire est valide, mais le message n'a pas été envoyé (démo front-end).";
  contactForm.reset();
});

// Bouton retour en haut, visible après un peu de défilement.
const backToTop = document.querySelector("#backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Apparition progressive des sections sans bloquer le contenu si l'API manque.
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// La date du pied de page suit l'année en cours.
document.querySelector("#currentYear").textContent = new Date().getFullYear();
