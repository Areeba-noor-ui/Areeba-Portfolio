
const contactForm = document.getElementById("contactForm");
const contactSubmit = document.getElementById("contactSubmit");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const formData = new FormData(contactForm);

        const formDataObject = {
            name: formData.get("name"),
            email: formData.get("email"),
            subject: formData.get("subject"),
            message: formData.get("message")
        };

        contactSubmit.disabled = true;

        const buttonText =
            contactSubmit.querySelector("span");

        if (buttonText) {
            buttonText.textContent = "SENDING...";
        }


        try {

            const response = await fetch("/api/contact", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formDataObject)

            });


            const contentType =
                response.headers.get("content-type") || "";

            let result;


            if (contentType.includes("application/json")) {

                result = await response.json();

            } else {

                const text = await response.text();

                console.error(
                    "Server returned non-JSON response:",
                    text
                );

                throw new Error(
                    `Server returned ${response.status}`
                );

            }


            if (!response.ok || !result.success) {

                throw new Error(
                    result.message ||
                    "Unable to send message."
                );

            }

            contactForm.style.display = "none";

            contactSuccess.classList.add("is-visible");

            contactForm.reset();


        } catch (error) {

            console.error(
                "Contact form error:",
                error
            );

            alert(
                "Unable to send your message. Please try again."
            );


        } finally {
            contactSubmit.disabled = false;

            if (buttonText) {
                buttonText.textContent = "SEND MESSAGE";
            }

        }

    });

}