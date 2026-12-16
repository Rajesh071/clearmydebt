const slides = [
  {
    label: "01 — BORROWER PROTECTION",
    title: "Stop loan harassment. Start living again.",
    description: "Understand your rights and take action against unlawful recovery practices.",
    button: "Get Free Assessment",
    link: "#assessment"
  },
  {
    label: "02 — FINANCIAL FREEDOM",
    title: "Multiple loans. One recovery plan.",
    description: "Calculate your outstanding debt and build an affordable repayment plan.",
    button: "Calculate Your Debt",
    link: "#calculator"
  },
  {
    label: "03 — LEGAL GUIDANCE",
    title: "Know your rights. Protect your dignity.",
    description: "Explore legal aid and official borrower protection resources.",
    button: "Explore Legal Support",
    link: "#legal"
  }
];

const hero = document.querySelector(".hero");
const heading = hero.querySelector("h1");
const description = hero.querySelector("p");
const eyebrow = hero.querySelector(".eyebrow");
const cta = hero.querySelector(".btn");

let currentSlide = 0;

const controls = document.createElement("div");
controls.className = "slide-controls";
controls.innerHTML = `
  <button type="button" id="prevSlide"
    aria-label="Previous slide">←</button>
  <span class="slide-count" id="slideCount"
    aria-live="polite">01 / 03</span>
  <button type="button" id="nextSlide"
    aria-label="Next slide">→</button>
`;

hero.appendChild(controls);

function renderSlide() {
  const slide = slides[currentSlide];
  eyebrow.textContent = slide.label;
  heading.textContent = slide.title;
  description.textContent = slide.description;
  cta.textContent = slide.button;
  cta.href = slide.link;

  document.getElementById("slideCount").textContent =
    String(currentSlide + 1).padStart(2, "0") + " / 03";

  heading.classList.remove("slide-animate");
  void heading.offsetWidth;
  heading.classList.add("slide-animate");
}

document.getElementById("nextSlide").onclick = () => {
  currentSlide = (currentSlide + 1) % slides.length;
  renderSlide();
};

document.getElementById("prevSlide").onclick = () => {
  currentSlide =
    (currentSlide - 1 + slides.length) % slides.length;
  renderSlide();
};

renderSlide();
