/* =====================================
   GREETING
===================================== */

const greeting = document.querySelector(".welcome p");

const hour = new Date().getHours();

let message = "";

if (hour < 12) {
    message = "Good morning";
}
else if (hour < 18) {
    message = "Good afternoon";
}
else {
    message = "Good evening";
}

greeting.innerHTML = `${message}, Praise 👋`;


/* =====================================
   SIDEBAR ACTIVE LINK
===================================== */

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        navLinks.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");

    });

});


/* =====================================
   SEARCH
===================================== */

const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");

function searchService(){

    const value = searchInput.value.trim();

    if(value === ""){

        alert("Please enter a service.");

        return;

    }

    console.log("Searching for:", value);

}

searchButton.addEventListener("click", searchService);

searchInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        searchService();

    }

});


/* =====================================
   SERVICE CARDS
===================================== */

const serviceCards = document.querySelectorAll(".card");

serviceCards.forEach(card=>{

    card.addEventListener("mouseenter", ()=>{

        card.style.transform = "translateY(-8px) scale(1.03)";

    });

    card.addEventListener("mouseleave", ()=>{

        card.style.transform = "translateY(0)";

    });

});


/* =====================================
   PROVIDER CARDS
===================================== */

const providers = document.querySelectorAll(".provider-card");

providers.forEach(card=>{

    card.addEventListener("click", ()=>{

        console.log(card.querySelector("h3").innerText);

    });

});


/* =====================================
   NOTIFICATION
===================================== */

const notification =
document.querySelector(".notification");

const badge =
document.querySelector(".badge");

notification.addEventListener("click",()=>{

    badge.style.display="none";

});


/* =====================================
   PROFILE
===================================== */

const profile =
document.querySelector(".profile");

profile.addEventListener("click",()=>{

    console.log("Profile clicked");

});


/* =====================================
   PAGE LOADED
===================================== */

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});