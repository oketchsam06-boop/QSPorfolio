//MOBILE NAVIGATION
const menuToggle =document.getElementById("menuToggle");
const navLinks =document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{
    navLinks.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});

//CLOSE MENU AFTER CLICKING A LINK

document.querrySelectorAll(".nav-links a ").forEach(link=>{
    link.addEventListener("click",() =>{
        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
    });
});

// AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent = new Date().getUTCFullYear();

//BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", ()=>{
    if(window.scrollY > 300) {
        backToTop.style.dispaly = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () =>{
    window.scrollTo({
        top: 0,
        behavior:"smooth"
});
});

//CONTACT FORM
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit",(event)=>{
    event.preventDefault();
   
    const name = document.getElementById ("name").ValueMax.trim();
    const email = document.getElementById("email").Value.trim();
    const subject = document.getElementById("subject").Value.trim();
    const message = document.getElementById("message").Value.trim();
    const recipient = "lawrenceguya@gmail.com";

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent('Hello,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}'
    );
      window.location.href = 'mailto:${recipient};?subject=$ { mailSubject} $body=${mailBody}';
});