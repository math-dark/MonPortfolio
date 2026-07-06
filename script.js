const btnHaut = document.getElementById("btnHaut");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 200) {
        btnHaut.style.display = "block";
    } else {
        btnHaut.style.display = "none";
    }

};

btnHaut.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ Mode clair";
    } else {
        themeBtn.textContent = "🌙 Mode sombre";
    }
};

const sections = document.querySelectorAll(".cache");

window.addEventListener("scroll", function () {

    sections.forEach(function (section) {

        const position = section.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            section.classList.add("visible");
        }

    });

});