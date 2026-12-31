// true on a computer with a mouse, false on a phone or a tablet
const hasMouse = window.matchMedia("(hover: hover)").matches;

// true when the visitor asked the computer for less motion
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


// ---------- Impact: the numbers count up from 0 ----------
function countUp(metric) {
  const value = metric.querySelector(".metric-value");
  const target = Number(value.dataset.count); // for example 15 or -3
  const unit = value.dataset.after; // for example %
  const steps = Math.abs(target);
  const stepTime = Math.max(45, 360 / steps);
  let step = 0;

  const show = () => {
    value.textContent = Math.sign(target) * step + unit;
  };

  clearInterval(value.timer);
  if (lessMotion) step = steps; // show the final number right away
  show();
  if (step === steps) return;

  value.timer = setInterval(() => {
    step += 1;
    show();
    if (step >= steps) clearInterval(value.timer);
  }, stepTime);
}

const metrics = document.querySelectorAll(".metric");

metrics.forEach((metric) => {
  metric.addEventListener("focus", () => countUp(metric)); // keyboard
  if (hasMouse) metric.addEventListener("mouseenter", () => countUp(metric));
});


// ---------- Phones: no hover, so numbers count on scroll and cards open with a tap ----------
if (!hasMouse) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-open");
      countUp(entry.target);
      watcher.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  metrics.forEach((metric) => watcher.observe(metric));

  document.querySelectorAll(".benefit-card, .solution-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("is-open"));
  });
}


// ---------- City: a click on the green roof plants the garden ----------
const roof = document.querySelector(".roof-garden");

function toggleRoof() {
  const planted = roof.classList.toggle("is-planted");
  roof.setAttribute("aria-pressed", planted);
}

roof.addEventListener("click", toggleRoof);
roof.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault(); // Space should not scroll the page
    toggleRoof();
  }
});


// ---------- Contact: the button drops the green seeds into the hole ----------
const form = document.querySelector(".idea-form");
const button = form.querySelector(".plant-button");
const planting = form.querySelector(".planting");
const status = form.querySelector("[role='status']");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // there is no server, so the page stays open
  button.classList.remove("is-planting");
  planting.classList.remove("is-planting");
  status.textContent = "הזרעים נשתלים באדמה"; // read by screen readers
  if (lessMotion) return;

  void planting.offsetWidth; // lets the animation start again on a second click
  button.classList.add("is-planting");
  planting.classList.add("is-planting");
});

planting.addEventListener("animationend", () => {
  button.classList.remove("is-planting");
  planting.classList.remove("is-planting");
  status.textContent = "";
});
