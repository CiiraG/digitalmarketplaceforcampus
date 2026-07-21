const phone=document.getElementById("phone");
const glow=document.getElementById("glow");
const cart=document.getElementById("cart");
const services=document.querySelectorAll(".icon");
const orbit=document.getElementById("orbit");
const basket=document.querySelector(".basket");

window.addEventListener("load",()=>
    {
    phone.classList.add("phone-rise");
    setTimeout(()=>
        {
        glow.classList.add("glow-open");
        },700);

    setTimeout(()=>
        {
        cart.classList.add("cart-rise");
        },1200);

    setTimeout(()=>
        {
        cart.classList.add("cart-float");
        },1900);

    setTimeout(()=>
        {
        services.forEach((service,index)=>
            {
            setTimeout(()=>
                {
                service.classList.add("show-service");
                },index*100);
            });
        },2000);

    setTimeout(() => 
        {
            orbit.classList.add("orbit-spin");
        }, 2800);

    setTimeout(() => 
        {
            orbit.style.animationPlayState = "paused";
        }, 5000);

    setTimeout(() => 
        {
            services.forEach((icon,index)=>
                {
                    setTimeout(()=>
                        {
                            icon.classList.add("into-cart");
                        },index*120);
                });
        },5300);
    
    setTimeout(() => 
        {
            basket.classList.add("basket-load");
        },5400);
    
    setTimeout(() => 
        {
            cart.classList.add("cart-pulse");
        },6100);
    
    setTimeout(() => 
        {
            cart.classList.add("cart-collapse");
        },6900);

    setTimeout(() => 
        {
            glow.classList.remove("glow-open");
            glow.classList.add("glow-collapse");
        },7600);
    }
);