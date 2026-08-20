document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Dark Mode Toggle dengan LocalStorage
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const icon = themeToggle.querySelector("i");

    // Cek tema yang tersimpan
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        icon.classList.replace("fa-moon", "fa-sun");
    }

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        if (body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            icon.classList.replace("fa-moon", "fa-sun");
        } else {
            localStorage.setItem("theme", "light");
            icon.classList.replace("fa-sun", "fa-moon");
        }
    });

    // 2. Mobile Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("nav-active");
        // Ganti icon hamburger ke X
        const toggleIcon = hamburger.querySelector("i");
        if(navLinks.classList.contains("nav-active")){
            toggleIcon.classList.replace("fa-bars", "fa-times");
        } else {
            toggleIcon.classList.replace("fa-times", "fa-bars");
        }
    });

    // Tutup menu saat link diklik (di HP)
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("nav-active");
            hamburger.querySelector("i").classList.replace("fa-times", "fa-bars");
        });
    });

    // 3. Efek Mengetik (Typing Effect)
    const textArray = ["Web Developer.", "UI/UX Designer.", "Freelancer."];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById("typing");

    function typeEffect() {
        const currentText = textArray[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Jeda sebelum menghapus
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            typeSpeed = 500; // Jeda sebelum mengetik kata baru
        }

        setTimeout(typeEffect, typeSpeed);
    }
    
    // Mulai efek mengetik
    typeEffect();

    // 4. Animasi Scroll (Scroll Reveal) Menggunakan IntersectionObserver
    const revealElements = document.querySelectorAll(".reveal");

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // Hanya animasi 1x saat load
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

});
          
