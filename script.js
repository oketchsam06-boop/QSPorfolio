//MOBILE HAMBURGER NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks){
     menuToggle.addEventListener("click", ()=>{

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded isOpen");

          menuToggle.setAttribute("aria-label", isOpen ? "close navigation manu" : "Open navigation menu");
          menuToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>'

     });
     //CLOSE MENU AFTER CLICKING A NAVIGATION LINK

     navLinks.querySelectorAll("a").forEach(link =>{
        link.addEventListener("click", ()=>{
            navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
             menuToggle.setAttribute("aria-label",
                "Open navigation menu"
             );
             menuToggle.innerHTML = '<i class ="fas fa-bars"></i>';        
        });
     });

     //CLOSE MENU AFTER CLICKING OUTSIDE NAVIGATION

     document.addEventListener("click", (event) => {
        if (
            !menuToggle.contains(event.target) && !navLinks.contains(event.target)
        ) {
            navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-exapanded", "false");
           menuToggle.setAttribute("aria-label", "Open navigation menu");
           menuToggle.innerHTML = '<I class = "fas fa-bars"></i>';       
        }
     });
}

//AUTOMATIC CURRENT YEAR

const yearElement = document.getElementById("year");

if(yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


//BACK  TO TOP

const backToTop = document.getElementById("backToTop");

if(backToTop){
     
    window.addEventListener("scroll",()=>{
        if(window.scrollY > 300) {
            backToTop.style.dispaly = "flex";
        }else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click",()=>{

        window.scrollTo({
            top: 0,
            behavior:"smooth"
        });
    });
}

     //CONTACT FORM

     const contactForm = document.getElementById("contactForm");

     if(contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

          const name = document.getElementById("name").ariaValueMax.trim();  
          const email = document.getElementById("email").ariaValueMax.trim();
           const subject = document.getElementById("subject").ariaValueMax.trim(); 
            const message = document.getElementById("message").ariaValueMax.trim();     
            const recipient = "oketchsam06@gmail.com";

            const mailSubject = encodeURIComponent(subject);
            const mailBody = encodeURIComponent(`Hello Samuel,
                ${message}
                From: ${name}
                Email: ${email}`
                );
                
                 const mailtoLink = `mailto:${recipient}?subject=$
                 {mailSubject}&body=${mailBody}`;

                   Window.location.href = mailtoLink;

        });
     }