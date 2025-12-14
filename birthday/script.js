AOS.init();

new Typed('#typed', {
  strings: [
    "My Love ❤️",
    "My Forever 💕",
    "My Everything 🌸"
  ],
  typeSpeed: 70,
  backSpeed: 40,
  loop: true
});

function showMessage() {
  document.getElementById('popup').style.display = 'flex';
}

function closeMessage() {
  document.getElementById('popup').style.display = 'none';
}
