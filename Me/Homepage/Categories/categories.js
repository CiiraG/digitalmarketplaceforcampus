/* ==========================================
   CATEGORIES.JS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       FILTER BUTTONS
    ============================ */

    const filterButtons = document.querySelectorAll(".filters button");
    const vendorCards = document.querySelectorAll(".vendor-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active-filter")
            );

            button.classList.add("active-filter");

            const category =
                button.textContent.toLowerCase();

            vendorCards.forEach(card => {

                if(category === "all"){

                    card.style.display = "block";

                    return;

                }

                if(card.dataset.category === category){

                    card.style.display = "block";

                }else{

                    card.style.display = "none";

                }

            });

        });

    });


    /* ===========================
       SEARCH
    ============================ */

    const searchInput =
        document.querySelector(".search-box input");

    searchInput.addEventListener("keyup", () => {

        const value =
            searchInput.value.toLowerCase();

        vendorCards.forEach(card => {

            const name =
                card.querySelector("h3")
                .textContent
                .toLowerCase();

            if(name.includes(value)){

                card.style.display = "block";

            }else{

                card.style.display = "none";

            }

        });

    });


  /* ==========================================
   LOGIN MODAL
========================================== */

function showLoginModal(){

    // Prevent duplicate modals
    if(document.querySelector(".login-modal-overlay")){
        return;
    }

    const overlay = document.createElement("div");

    overlay.className = "login-modal-overlay";

    overlay.innerHTML = `

        <div class="login-modal">

            <div class="lock-icon">

                <i class="fa-solid fa-lock"></i>

            </div>

            <h2>Sign In Required</h2>

            <p>
                Please sign in to view this vendor's
                profile, portfolio and services.
            </p>

            <div class="modal-buttons">

                <button class="login-btn">
                    Log In
                </button>

                <button class="signup-btn">
                    Create Account
                </button>

            </div>

            <button class="close-modal">

                <i class="fa-solid fa-xmark"></i>

            </button>

        </div>

    `;

    document.body.appendChild(overlay);

    // Close

    overlay
    .querySelector(".close-modal")
    .addEventListener("click",()=>{

        overlay.remove();

    });

    // Click outside

    overlay.addEventListener("click",(e)=>{

        if(e.target===overlay){

            overlay.remove();

        }

    });

    // Login

    overlay
    .querySelector(".login-btn")
    .addEventListener("click",()=>{

        window.location.href="login.html";

    });

    // Signup

    overlay
    .querySelector(".signup-btn")
    .addEventListener("click",()=>{

        window.location.href="signup.html";

    });

}


/* ==========================================
   VIEW PROFILE
========================================== */

const profileButtons =
document.querySelectorAll(".view-btn");

profileButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const loggedIn=false;

        if(!loggedIn){

            showLoginModal();

            return;

        }

        window.location.href="vendor-profile.html";

    });

});

    /* ===========================
       CARD ANIMATION
    ============================ */

    vendorCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transition =
                ".35s ease";

        });

    });

});

/*=== Favourite Button===*/

document.querySelectorAll(".favorite-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        const icon=button.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

        button.classList.toggle("liked");

    });

});

