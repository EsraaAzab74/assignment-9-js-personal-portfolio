//   Variables
// 1-Active-Links
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");

// 2- Dark-Light Mode
var themeToggle = document.getElementById("theme-toggle-button");
var html = document.documentElement;
// 3-portofilo
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");
// 4- Testmonials
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var currentIndex = 0;
// 5- Sidebar
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var gearBtn = document.getElementById("settings-toggle");
var fontOptions = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");
var resetBtn = document.getElementById("reset-settings");
var body = document.body;

//  6- Scroll-To-Top
var scrollToTop = document.getElementById("scroll-to-top");

//   Events
// 1-Active-Links
window.addEventListener("scroll", setActiveLink);
setActiveLink();
//  2- Dark-Light Mode
if (localStorage.getItem("theme") === "dark") {
    html.classList.add("dark");
    themeToggle.setAttribute("aria-pressed", "true");
}
    themeToggle.addEventListener("click", function () {
    html.classList.toggle("dark");
    if (html.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.setAttribute("aria-pressed", "true");
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.setAttribute("aria-pressed", "false");
    }
});
// 3-portofilo
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterButtons.forEach(function (btn) {
            btn.classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
            btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
            btn.setAttribute("aria-pressed", "false");
        });
        button.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
        button.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        button.setAttribute("aria-pressed", "true");
        
        var filter = button.dataset.filter;
        portfolioItems.forEach(function (item) {
            if (filter === "all" || item.dataset.category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });

    });  
});    
// 4- Testmonials
var maxIndex = indicators.length - 1;

nextBtn.addEventListener("click", function () {
    if (currentIndex < maxIndex) {
        currentIndex = currentIndex + 1;
        goTo(currentIndex);
    }
});

prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
        currentIndex = currentIndex - 1;
        goTo(currentIndex);
    }
});
indicators.forEach(function (dot) {
    dot.addEventListener("click", function () {
        currentIndex = Number(dot.dataset.index);
        goTo(currentIndex);
    });
});
window.addEventListener("resize", function () {
    goTo(currentIndex);
});
updateIndicators(0);
// 5- Sidebar
gearBtn.addEventListener("click", openSidebar);
closeSettings.addEventListener("click", closeSidebar);

// ===== 5) الخطوط: الضغط والحفظ =====
fontOptions.forEach(function (option) {
    option.addEventListener("click", function () {
        applyFont(option.dataset.font);
        localStorage.setItem("font", option.dataset.font);
    });
});

// ===== 6) الألوان: نرسم الدواير =====
var themeColors = [
    { name: "بنفسجي", value: "#6366f1" },
    { name: "وردي", value: "#ec4899" },
    { name: "سماوي", value: "#06b6d4" },
    { name: "تيل", value: "#14b8a6" },
    { name: "أحمر", value: "#f43f5e" },
    { name: "ذهبي", value: "#eab308" }
];

themeColors.forEach(function (color) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "color-option w-10 h-10 rounded-full cursor-pointer mx-auto";
    btn.style.backgroundColor = color.value;
    btn.setAttribute("aria-label", color.name);
    btn.dataset.color = color.value;

    btn.addEventListener("click", function () {
        applyColor(color.value);
        localStorage.setItem("primaryColor", color.value);
    });

    colorsGrid.appendChild(btn);
});

resetBtn.addEventListener("click", function () {
    applyColor("#6366f1");
    applyFont("tajawal");

    localStorage.removeItem("primaryColor");
    localStorage.removeItem("font");

    document.querySelectorAll(".color-option").forEach(function (b) {
        b.classList.remove("active");
    });
});

var savedColor = localStorage.getItem("primaryColor");
var savedFont = localStorage.getItem("font");

if (savedColor) {
    applyColor(savedColor);
}

if (savedFont) {
    applyFont(savedFont);
}
//   6-scroll-to-top
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollToTop.classList.remove("opacity-0", "invisible");
    } else {
        scrollToTop.classList.add("opacity-0", "invisible");
    }
});
scrollToTop.addEventListener("click", function (){
    window.scrollTo({
    top: 0,
    behavior: "smooth"
});
})

//   Functions
// 1-Active-Links
function setActiveLink() {
    var current = "";

    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 100) {
            current = section.id;
        }
    });
    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}
// 4- Testmonials
function updateIndicators(index) {
    indicators.forEach(function (dot, i) {
        if (i === index) {
            dot.classList.add("active");
            dot.setAttribute("aria-selected", "true");
        } else {
            dot.classList.remove("active");
            dot.setAttribute("aria-selected", "false");
        }
    });
}
function goTo(index) {
      var cardWidth = cards[0].offsetWidth;
    carousel.style.transform = "translateX(" + (index * cardWidth) + "px)";
    updateIndicators(index);
}
// 5- Sidebar
function openSidebar() {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "false");
    gearBtn.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    gearBtn.setAttribute("aria-expanded", "false");
}
function applyFont(fontName) {
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    body.classList.add("font-" + fontName);

    fontOptions.forEach(function (opt) {
        if (opt.dataset.font === fontName) {
            opt.classList.add("active");
            opt.setAttribute("aria-checked", "true");
        } else {
            opt.classList.remove("active");
            opt.setAttribute("aria-checked", "false");
        }
    });
}
function applyColor(colorValue) {
    document.documentElement.style.setProperty("--color-primary", colorValue);

    var colorBtns = document.querySelectorAll(".color-option");
    colorBtns.forEach(function (b) {
        if (b.dataset.color === colorValue) {
            b.classList.add("active");
        } else {
            b.classList.remove("active");
        }
    });
}