// Typing effect for role text
const text = "Full Stack Web Developer | Freelancer";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

// Start typing effect after page load
window.onload = function() {
  document.getElementById("typing").innerHTML = "";
  typeEffect();
};
