function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

window.addEventListener("scroll", function() {
    const cards = document.querySelectorAll(".project-card, .skill-card, .research-card, .architecture-card");
    const triggerBottom = window.innerHeight * 0.8;

    cards.forEach(card => {
        const boxTop = card.getBoundingClientRect().top;

        if(boxTop < triggerBottom) {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }
    });
});
