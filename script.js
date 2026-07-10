const weddingDate = new Date("2026-07-26T13:50:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  let distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML = "<div style='grid-column:1/-1'><strong>💍</strong><span>Today is the day!</span></div>";
    return;
  }

  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;

  document.getElementById("days").textContent = Math.floor(distance / day);
  document.getElementById("hours").textContent = String(Math.floor((distance % day) / hour)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor((distance % hour) / minute)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.floor((distance % minute) / 1000)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Replace "#" below with the exact Google Maps share link before publishing.
const exactGoogleMapsLink = "https://maps.app.goo.gl/nWNHzrxZfhxeuZoR8";
const mapLink = document.getElementById("mapLink");
mapLink.href = exactGoogleMapsLink;
mapLink.addEventListener("click", (event) => {
  if (exactGoogleMapsLink === "#") {
    event.preventDefault();
    alert("Please add the exact Google Maps link in script.js before publishing.");
  }
});