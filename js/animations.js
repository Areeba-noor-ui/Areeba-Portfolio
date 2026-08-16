/* =========================================================
   SCROLL REVEAL — BOTH DIRECTIONS
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                } else {

                    entry.target.classList.remove("visible");

                }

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
