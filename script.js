function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

window.addEventListener("scroll", reveal);

function reveal() {
    const cards = document.querySelectorAll(
        ".project-card, .skill-card, .research-card, .architecture-card"
    );

    const windowHeight = window.innerHeight;

    cards.forEach(card => {
        const elementTop = card.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}

reveal();
