
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  navbar.classList.toggle("active");
  menuIcon.classList.toggle("bx-x"); 
};

document.querySelectorAll(".navbar a").forEach(link => {
  link.onclick = () => {
    navbar.classList.remove("active");
    menuIcon.classList.remove("bx-x"); 
  };
});

const roles = [
  "Web Developer",
  "Frontend Developer",
  "Backend Developer",
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 120;

const textSpan = document.querySelector(".multile-text");

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting && charIndex < currentRole.length) {
    charIndex++;
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
  } else if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  textSpan.textContent = currentRole.substring(0, charIndex);
  setTimeout(typeEffect, isDeleting ? 60 : speed);
}

typeEffect();