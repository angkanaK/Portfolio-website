const nameText = document.getElementById("name-text");
const originalText = nameText.textContent;

nameText.addEventListener("mouseenter", () => {
    nameText.textContent = "Booklynz";
});

nameText.addEventListener("mouseleave", () => {
    nameText.textContent = originalText;
});