document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero");

    const images = [
        "./images/carrousel/fondo.png",
        "./images/carrousel/fondo2.png",
        "./images/carrousel/fondo3.png",
        "./images/carrousel/fondo4.jpeg",
    ];

    // Crear dinámicamente los elementos <img>
    images.forEach((src, i) => {
        const img = document.createElement("img");
        img.src = src;
        if (i === 0) img.classList.add("active");
        hero.appendChild(img);
    });

    let index = 0;
    const imgs = hero.querySelectorAll("img");

    // Rotación automática de imágenes
    setInterval(() => {
        imgs[index].classList.remove("active");
        index = (index + 1) % imgs.length;
        imgs[index].classList.add("active");
    }, 4000);

    // 🧭 Menú responsivo
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    // 🔒 Asegura que el menú inicie cerrado
    if (navMenu) navMenu.classList.remove("show");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("show");
            menuToggle.classList.toggle("active", isOpen);
        });

        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("show");
                menuToggle.classList.remove("active");
            });
        });
    }
});
