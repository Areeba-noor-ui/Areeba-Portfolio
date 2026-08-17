/* =====================================================
   SKILLS — SATELLITE ORBIT
===================================================== */

const skillsOrbit =
    document.getElementById("skillsOrbit");

const orbitSatellites =
    document.getElementById("orbitSatellites");

const orbitStatus =
    document.getElementById("orbitStatus");


if (
    skillsOrbit &&
    orbitSatellites
) {

    /* =================================================
       TECHNOLOGY DATA
    ================================================= */

    const technologies = [

        {
            name: "HTML",
            icon: "fa-brands fa-html5"
        },

        {
            name: "CSS",
            icon: "fa-brands fa-css3-alt"
        },

        {
            name: "JavaScript",
            icon: "fa-brands fa-js"
        },

        {
            name: "Bootstrap",
            icon: "fa-brands fa-bootstrap"
        },

        {
            name: "PHP",
            icon: "fa-brands fa-php"
        },

        {
            name: "SQL",
            icon: "fa-solid fa-database"
        },

        {
            name: "Python",
            icon: "fa-brands fa-python"
        },

        {
            name: "Firebase",
            icon: "fa-solid fa-fire"
        },

        {
            name: "GitHub",
            icon: "fa-brands fa-github"
        },

        {
            name: "AI Agents",
            icon: "fa-solid fa-robot"
        },

        {
            name: "Generative AI",
            icon: "fa-solid fa-wand-magic-sparkles"
        },

        {
            name: "Claude",
            icon: "fa-solid fa-comment"
        },

        {
            name: "Gemini",
            icon: "fa-solid fa-gem"
        },

        {
            name: "ChatGPT",
            icon: "fa-solid fa-brain"
        },

        {
            name: "Codex",
            icon: "fa-solid fa-code"
        },

        {
            name: "Lovable",
            icon: "fa-solid fa-heart"
        },

        {
            name: "Antigravity",
            icon: "fa-solid fa-atom"
        },

        {
            name: "Emergent AI",
            icon: "fa-solid fa-microchip"
        },

        {
            name: "Cortex",
            icon: "fa-solid fa-circle-nodes"
        }

    ];


    /* =================================================
       CREATE SATELLITES
    ================================================= */

    technologies.forEach(
        (technology, index) => {

            const satellite =
                document.createElement("div");

            satellite.className =
                "orbit-satellite";

            satellite.dataset.name =
                technology.name;

            satellite.innerHTML =
                `<i class="${technology.icon}"></i>`;

            satellite.dataset.index =
                index;

            orbitSatellites.appendChild(
                satellite
            );

        }
    );


    const satellites =
        Array.from(
            document.querySelectorAll(
                ".orbit-satellite"
            )
        );


    /* =================================================
       ORBIT SETTINGS
    ================================================= */

    let angle = 0;

    let animationFrame;

    let isPaused = false;

    let lastTime = performance.now();

    const speed =
        0.00035;


    /* =================================================
       UPDATE POSITIONS
    ================================================= */

    function updateOrbit(time) {

        const delta =
            time - lastTime;

        lastTime = time;


        if (!isPaused) {

            angle +=
                delta * speed;

        }


        const orbitRect =
            skillsOrbit.getBoundingClientRect();


        const width =
            orbitRect.width;

        const height =
            orbitRect.height;


        satellites.forEach(
            (satellite, index) => {

                const orbitLevel =
                    index % 3;


                let radius;

                if (orbitLevel === 0) {

                    radius =
                        Math.min(
                            width,
                            height
                        ) * .19;

                }

                else if (
                    orbitLevel === 1
                ) {

                    radius =
                        Math.min(
                            width,
                            height
                        ) * .32;

                }

                else {

                    radius =
                        Math.min(
                            width,
                            height
                        ) * .45;

                }


                const offset =
                    (
                        index /
                        satellites.length
                    ) *
                    Math.PI *
                    2;


                const currentAngle =
                    angle +
                    offset;


                const x =
                    Math.cos(
                        currentAngle
                    ) * radius;


                const y =
                    Math.sin(
                        currentAngle
                    ) * radius;


                satellite.style.left =
                    `calc(50% + ${x}px)`;

                satellite.style.top =
                    `calc(50% + ${y}px)`;

                satellite.style.transform =
                    "translate(-50%, -50%)";

            }
        );


        animationFrame =
            requestAnimationFrame(
                updateOrbit
            );

    }


    /* =================================================
       START
    ================================================= */

    animationFrame =
        requestAnimationFrame(
            updateOrbit
        );


    /* =================================================
       HOVER PAUSE
    ================================================= */

    satellites.forEach(
        satellite => {

            satellite.addEventListener(
                "mouseenter",
                () => {

                    isPaused =
                        true;

                    orbitStatus.textContent =
                        satellite.dataset.name;

                }
            );


            satellite.addEventListener(
                "mouseleave",
                () => {

                    isPaused =
                        false;

                    orbitStatus.textContent =
                        "EXPLORING";

                }
            );

        }
    );


    /* =================================================
       ORBIT HOVER
    ================================================= */

    skillsOrbit.addEventListener(
        "mouseleave",
        () => {

            isPaused =
                false;

            orbitStatus.textContent =
                "EXPLORING";

        }
    );


    /* =================================================
       CLEANUP
    ================================================= */

    window.addEventListener(
        "beforeunload",
        () => {

            cancelAnimationFrame(
                animationFrame
            );

        }
    );

}


/* =====================================================
   SKILLS — BIDIRECTIONAL REVEAL
===================================================== */

const skillsRevealElements =
    document.querySelectorAll(
        ".skills-reveal"
    );


if (
    skillsRevealElements.length
) {

    const skillsRevealObserver =
        new IntersectionObserver(
            (
                entries
            ) => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList
                                .add(
                                    "is-visible"
                                );

                        }

                        else {

                            entry.target.classList
                                .remove(
                                    "is-visible"
                                );

                        }

                    }
                );

            },
            {
                threshold: .12
            }
        );


    skillsRevealElements.forEach(
        element => {

            skillsRevealObserver.observe(
                element
            );

        }
    );

}