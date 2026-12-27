// Apna WhatsApp number yahan likhein: 91 ke saath, sirf digits
const WHATSAPP_NUMBER = "";

// Scroll karne par hero photo poori khulti hai
const win = document.querySelector(".window");
addEventListener("scroll", () => win.style.setProperty("--p", Math.max(0, 1 - scrollY / 350)), { passive: true });

// Gallery: jis photo par tap karein woh badi ho
const strips = document.querySelectorAll(".strip");
strips.forEach((s) => s.addEventListener("click", () => strips.forEach((x) => x.classList.toggle("on", x === s))));

// BMI
const h = document.getElementById("h");
const w = document.getElementById("w");
function bmi() {
  document.getElementById("hv").textContent = h.value;
  document.getElementById("wv").textContent = w.value;
  const value = w.value / (h.value / 100) ** 2;
  document.getElementById("result").textContent = `BMI ${value.toFixed(1)}`;
}
h.addEventListener("input", bmi);
w.addEventListener("input", bmi);
bmi();

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const text = `I would like a free trial.\nName: ${d.name}\nPhone: ${d.phone}\nTime: ${d.time}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

// Headings aur steps scroll par aayein
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("seen");
  }));
  document.querySelectorAll("h2, .steps li, .coach img").forEach((el) => {
    el.classList.add("fade");
    watcher.observe(el);
  });
}
