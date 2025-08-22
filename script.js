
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
    // -------- popup contact --------
    const popup = document.getElementById("contact-popup");
    const openBtn = document.getElementById("contact-btn");
    const closeBtn = document.querySelector(".close-btn");

    // เปิด popup
    openBtn.addEventListener("click", () => {
        popup.classList.add("active");
    });

    // ปิด popup ด้วยปุ่มกากบาท 
    closeBtn.addEventListener("click",()=>{
        popup.classList.remove("active");
    });

    // ปิด popup ถ้าคลิกข้างนอก
    window.addEventListener("click",(e) =>{
        if(e.target === popup) {
            popup.classList.remove("active");
        }
    });
});
