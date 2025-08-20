
document.addEventListener("DOMContentLoaded", function(){const nameText = document.getElementById("name-text");
const originalText = nameText.textContent;

nameText.addEventListener("mouseenter", () => {
    nameText.textContent = "Booklynz";
});

nameText.addEventListener("mouseleave", () => {
    nameText.textContent = originalText;
});



    var typed = new Typed("#typed", {
        strings: ["Web Designer", "Frontend Developer", "Learner"],
        typeSpeed: 70,
        backSpeed: 40,
        loop: true
    });
});
