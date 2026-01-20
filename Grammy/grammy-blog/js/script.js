
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeToggle");
    const thumb = document.getElementById("toggleThumb");
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        toggle.classList.add("dark");
        thumb.textContent = "🌒";
    } else {
        thumb.textContent = "🌞";
    }

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        toggle.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark-mode");
        thumb.textContent = isDark ? "🌒" : "🌞";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
});




const ads = document.querySelectorAll(".ad-image");
let currentAd = 0;

setInterval(() => {
    ads[currentAd].classList.remove("active");
    currentAd = (currentAd + 1) % ads.length;
    ads[currentAd].classList.add("active");
}, 3000); 



const pageNumbers = document.querySelectorAll(".page-footer .numbers span");

pageNumbers.forEach(num => {
    num.addEventListener("click", () => {
        pageNumbers.forEach(n => n.classList.remove("active"));

        num.classList.add("active");
    });
});
