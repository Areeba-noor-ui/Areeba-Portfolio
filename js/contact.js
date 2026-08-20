const contactForm =
    document.getElementById("contactForm");

const contactSubmit =
    document.getElementById("contactSubmit");

const contactSuccess =
    document.getElementById("contactSuccess");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const formData =
                new FormData(contactForm);

            const data = {
                name: formData.get("name"),
                email: formData.get("email"),
                subject: formData.get("subject"),
                message: formData.get("message")
            };


            // Loading state

            contactSubmit.disabled = true;

            contactSubmit.querySelector("span")
                .textContent = "SENDING...";


            try {

                const response =
                    await fetch("/api/contact", {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify(data)

                    });


                const result =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        result.message ||
                        "Something went wrong."
                    );

                }


                // Success

                contactForm.style.display =
                    "none";

                contactSuccess.classList.add(
                    "is-visible"
                );


                contactForm.reset();


            } catch (error) {

                console.error(error);

                alert(
                    "Unable to send your message. Please try again."
                );

            } finally {

                contactSubmit.disabled =
                    false;

                contactSubmit.querySelector("span")
                    .textContent =
                    "SEND MESSAGE";

            }

        }
    );

}