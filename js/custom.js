
document.addEventListener("DOMContentLoaded", function () {
    const element = document.querySelector(".animated-text");

    if (!element) return;

    const phrases = [
        "Full-Stack Development",
        "QA Automation",
        "Exploring AI Engineering"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        element.textContent = currentPhrase.substring(0, charIndex);

        if (!deleting) {
            charIndex++;

            if (charIndex > currentPhrase.length) {
                deleting = true;
                setTimeout(typeEffect, 1800);
                return;
            }
        } else {
            charIndex--;

            if (charIndex < 0) {
                charIndex = 0;
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        setTimeout(typeEffect, deleting ? 40 : 80);
    }

    typeEffect();
});
