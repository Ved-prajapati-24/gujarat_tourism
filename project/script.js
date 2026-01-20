let slides = [
    {
        image: "1.jpg",
        title: "Sasan Gir",
        subtitle: "National Park"
    },
    {
        image: "2.jpg",
        title: "Ahmedabad",
        subtitle: "Sabarmati Riverfront"
    },
    {
        image: "3.jpg",
        title: "Rann of Kutch",
        subtitle: "White Desert"
    }
];

let index = 0;
let heroImage = document.getElementById("heroImage");
let heroTitle = document.getElementById("heroTitle");
let heroSubtitle = document.getElementById("heroSubtitle");

function showSlide() {
    heroImage.classList.remove("hero-img");
    heroTitle.classList.remove("text-animate");
    heroSubtitle.classList.remove("text-animate");

    void heroImage.offsetWidth;

    heroImage.src = slides[index].image;
    heroTitle.innerText = slides[index].title;
    heroSubtitle.innerText = slides[index].subtitle;

    heroImage.classList.add("hero-img");
    heroTitle.classList.add("text-animate");
    heroSubtitle.classList.add("text-animate");
}

function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide();
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide();
}

setInterval(nextSlide, 3000);

function toggleFooter() {
    let menu = document.getElementById("footerMenu");
    let text = document.getElementById("toggleText");
    let icon = document.getElementById("toggleIcon");

    menu.classList.toggle("open");

    if (menu.classList.contains("open")) {
        text.innerText = "Close";
        icon.innerText = "▼";
    } else {
        text.innerText = "Open";
        icon.innerText = "▲";
    }
}
