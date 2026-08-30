/*=========================================
        VENDOR PROFILE
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================
        SMOOTH SCROLL
    =====================================*/

    const navLinks =
        document.querySelectorAll(".profile-nav a");

    navLinks.forEach(link => {

        link.addEventListener("click", function(e){

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        });

    });



    /*=====================================
        ACTIVE NAVIGATION
    =====================================*/

    const sections =
        document.querySelectorAll(".section");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top =
                section.offsetTop - 180;

            const height =
                section.clientHeight;

            if(pageYOffset >= top){

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active-tab");

            if(

                link.getAttribute("href") ===
                "#" + current

            ){

                link.classList.add("active-tab");

            }

        });

    });



    /*=====================================
        PORTFOLIO LIGHTBOX
    =====================================*/

    const portfolioImages =
        document.querySelectorAll(".portfolio-grid img");

    portfolioImages.forEach(image=>{

        image.addEventListener("click",()=>{

            const overlay =
                document.createElement("div");

            overlay.className="lightbox";

            overlay.innerHTML=`

                <img src="${image.src}">

            `;

            document.body.appendChild(overlay);

            overlay.addEventListener("click",()=>{

                overlay.remove();

            });

        });

    });



    /*=====================================
        HERO PARALLAX
    =====================================*/

    const hero =
        document.querySelector(".cover-image");

    window.addEventListener("scroll",()=>{

        const scroll =
            window.pageYOffset;

        hero.style.transform =
            `translateY(${scroll*.25}px) scale(1.08)`;

    });



    /*=====================================
        SERVICE CARD HOVER
    =====================================*/

    const services =
        document.querySelectorAll(".service-card");

    services.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform=
                "translateY(-8px) scale(1.02)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform=
                "translateY(0) scale(1)";

        });

    });



    /*=====================================
        FADE-IN ANIMATION
    =====================================*/

    const observer =
        new IntersectionObserver(entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("show");

                }

            });

        },{

            threshold:.2

        });

    sections.forEach(section=>{

        observer.observe(section);

    });



    /*=====================================
        CONTACT LINKS
    =====================================*/

    const contacts =
        document.querySelectorAll(".contact-grid a");

    contacts.forEach(contact=>{

        contact.addEventListener("mouseenter",()=>{

            contact.style.transform="translateX(8px)";

        });

        contact.addEventListener("mouseleave",()=>{

            contact.style.transform="translateX(0)";

        });

    });

});