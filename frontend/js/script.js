const form = document.querySelector(".contact-form");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const status = document.getElementById("form-status");
    try{

        const response = await fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name,
        email,
        phone,
        message
    })
});

const data = await response.json();

if (!response.ok) {
    throw new Error(data.message);
}
      

status.textContent = "✅ Thank you! Your message has been sent successfully.";
status.className = "success";;

        form.reset();

    }catch(error){

        status.textContent = "❌ Server Error! Please try again.";
status.className = "error";

        console.error(error);

    }finally{

        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;

    }

});
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

sections.forEach(section=>{
    section.classList.add("hidden");
    observer.observe(section);
});
const topBtn = document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll",()=>{

        if(window.scrollY>300){
            topBtn.style.display="block";
        }else{
            topBtn.style.display="none";
        }

    });

    topBtn.addEventListener("click",()=>{

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}
// =============================
// Preloader
// =============================
document.addEventListener("DOMContentLoaded", () => {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.style.display = "none";
    }

});
// ===========================
// Scroll Progress Bar
// ===========================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercent = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        scrollPercent + "%";

});
// ======================
// Dark Mode
// ======================

const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeBtn.textContent = "🌙";
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "🌙";
        } else {
            localStorage.setItem("theme", "light");
            themeBtn.textContent = "🌞";
        }

    });

}
// ===========================
// Animated Counter
// ===========================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;

            const updateCounter = () => {

                const increment = Math.ceil(target / 100);

                if(count < target){

                    count += increment;
                    counter.innerText = count;

                    setTimeout(updateCounter,20);

                }else{

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});
// ===========================
// Testimonials Slider
// ===========================

const testimonials = document.querySelectorAll(".testimonial-card");

let currentTestimonial = 0;

setInterval(() => {

    testimonials[currentTestimonial].classList.remove("active");

    currentTestimonial++;

    if(currentTestimonial >= testimonials.length){

        currentTestimonial = 0;

    }

    testimonials[currentTestimonial].classList.add("active");

},4000);
AOS.init({

    duration:1000,

    once:true,

    offset:100,

});
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }

});
// ===========================
// Mouse Glow
// ===========================

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});