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
controls.className = "slide-dots";

slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slide-dot";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    dot.addEventListener("click", () => {
        if (currentSlide === index) return;
        currentSlide = index;
        renderSlide();
    });

    controls.appendChild(dot);
});

hero.appendChild(controls);

function renderSlide() {
    const slide = slides[currentSlide];

    eyebrow.textContent = slide.label;
    heading.textContent = slide.title;
    description.textContent = slide.description;
    cta.textContent = slide.button;
    cta.href = slide.link;

    controls.querySelectorAll(".slide-dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
        dot.setAttribute("aria-pressed", index === currentSlide);
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        [heading, description, eyebrow].forEach(element => {
            element.getAnimations().forEach(animation => animation.cancel());
            element.animate(
                [{ opacity: 0.65 }, { opacity: 1 }],
                { duration: 220, easing: "ease-out" }
            );
        });
    }
}

renderSlide();
