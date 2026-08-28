/*=========================================*
    VENDOR ONBOARDING
*=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================
            ELEMENTS
    =====================================*/

    const steps = document.querySelectorAll(".form-step");
    const nextBtns = document.querySelectorAll(".next-btn");
    const backBtns = document.querySelectorAll(".back-btn");

    const progressFill =
        document.querySelector(".progress-fill");

    const progressSteps =
        document.querySelectorAll(".progress-steps span");

    const form =
        document.getElementById("vendorForm");

    let currentStep = 0;


    /*=====================================
            SHOW STEP
    =====================================*/

    function showStep(index) {

        steps.forEach(step => {
            step.classList.remove("active");
        });

        progressSteps.forEach(step => {
            step.classList.remove("active");
        });

        steps[index].classList.add("active");
        progressSteps[index].classList.add("active");

        const progress =
            ((index + 1) / steps.length) * 100;

        progressFill.style.width =
            progress + "%";
    }


    /*=====================================
            VALIDATION
    =====================================*/

    function validateStep() {

        const inputs =
            steps[currentStep].querySelectorAll(
                "input[required], select[required], textarea[required]"
            );

        for (const input of inputs) {

            if (input.value.trim() === "") {

                input.focus();

                alert(
                    "Please complete all required fields."
                );

                return false;
            }
        }

        return true;
    }


    /*=====================================
            NEXT BUTTON
    =====================================*/

    nextBtns.forEach(button => {

        button.addEventListener("click", () => {

            if (!validateStep()) {
                return;
            }

            if (currentStep < steps.length - 1) {

                currentStep++;

                showStep(currentStep);

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

        });

    });


    /*=====================================
            BACK BUTTON
    =====================================*/

    backBtns.forEach(button => {

        button.addEventListener("click", () => {

            if (currentStep > 0) {

                currentStep--;

                showStep(currentStep);

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

        });

    });


    /*=====================================
            INITIAL STEP
    =====================================*/

    showStep(currentStep);


    /*=====================================
            IMAGE PREVIEW
    =====================================*/

    const uploadInputs =
        document.querySelectorAll(".upload-box input[type='file']");


    uploadInputs.forEach((input, index) => {

        input.addEventListener("change", function () {

            const files = [...this.files];

            if (!files.length) {
                return;
            }


            /* Remove previous preview */

            const uploadBox =
                this.closest(".upload-box");

            const oldPreview =
                uploadBox.querySelector(".image-preview");

            if (oldPreview) {
                oldPreview.remove();
            }


            /* Create preview container */

            const preview =
                document.createElement("div");

            preview.className = "image-preview";


            /* Portfolio allows multiple images */

            files.forEach(file => {

                const img =
                    document.createElement("img");

                img.src =
                    URL.createObjectURL(file);

                img.alt = "Uploaded image";

                preview.appendChild(img);

            });


            uploadBox.appendChild(preview);

        });

    });


    /*=====================================
            SUBMIT
    =====================================*/

    form.addEventListener("submit", function (event) {

        event.preventDefault();


        const successModal =
            document.getElementById("successModal");

        const dashboardBtn =
            document.getElementById("dashboardBtn");


        successModal.classList.add("show");


        dashboardBtn.addEventListener("click", () => {

            window.location.href =
                "../../homepage.html";

        });

    });

});