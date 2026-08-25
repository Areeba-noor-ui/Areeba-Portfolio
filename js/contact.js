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

const result = await fetch("/api/contact", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name,
        email,
        subject,
        message
    })
});

const contentType = result.headers.get("content-type") || "";

let data;

if (contentType.includes("application/json")) {
    data = await result.json();
} else {
    const text = await result.text();

    console.error("Server result:", text);

    throw new Error(
        `Server returned ${result.status}`
    );
}

if (!result.ok || !data.success) {
    throw new Error(
        data.message || "Unable to send message."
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