/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});

/* =====================================================
   ABOUT — INTERACTIVE WORD
===================================================== */

const aboutWord =
    document.querySelector(".flip-word");

if (aboutWord) {

    const words = [
        "WEB",
        "SOFTWARE",
        "AI"
    ];

    let wordIndex = 0;

    setInterval(() => {

        wordIndex =
            (wordIndex + 1) %
            words.length;

        aboutWord.style.transform =
            "translateY(-110%)";

        setTimeout(() => {

            aboutWord.textContent =
                words[wordIndex];

            aboutWord.style.transform =
                "translateY(0)";

        }, 450);

    }, 3500);

}
