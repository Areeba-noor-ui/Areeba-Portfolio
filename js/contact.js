/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm = document.getElementById("contactForm");
const contactSubmit = document.getElementById("contactSubmit");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        /* ---------------------------------------------
           ELEMENTS
        --------------------------------------------- */

        const name =
            document.getElementById("contactName");

        const email =
            document.getElementById("contactEmail");

        const subject =
            document.getElementById("contactSubject");

        const message =
            document.getElementById("contactMessage");


        /* ---------------------------------------------
           BASIC VALIDATION
        --------------------------------------------- */

        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !subject.value.trim() ||
            !message.value.trim()
        ) {

            return;

        }


        /* ---------------------------------------------
           EMAIL VALIDATION
        --------------------------------------------- */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            email.focus();

            return;

        }


        /* ---------------------------------------------
           BUTTON LOADING STATE
        --------------------------------------------- */

        const originalButtonHTML =
            contactSubmit.innerHTML;

        contactSubmit.disabled = true;

        contactSubmit.innerHTML = `
            <span>SENDING...</span>
            <i class="fa-solid fa-spinner fa-spin"></i>
        `;



        const formData = {

            name: name.value.trim(),

            email: email.value.trim(),

            subject: subject.value.trim(),

            message: message.value.trim()

        };


        try {


            const response =
                await fetch("/api/contact", {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(formData)

                });


            const result =
                await response.json();


            if (response.ok && result.success) {

                contactForm.reset();

                contactSubmit.innerHTML = `
                    <span>SENT</span>
                    <i class="fa-solid fa-check"></i>
                `;

                if (contactSuccess) {

                    contactSuccess.classList.add(
                        "active"
                    );

                }

                return;

            }


            throw new Error(
                result.message ||
                "Something went wrong."
            );


        } catch (error) {

            console.error(
                "Contact form error:",
                error
            );

            contactSubmit.innerHTML = `
                <span>TRY AGAIN</span>
                <i class="fa-solid fa-rotate-right"></i>
            `;


            setTimeout(() => {

                contactSubmit.disabled = false;

                contactSubmit.innerHTML =
                    originalButtonHTML;

            }, 2500);

        }

    });

}