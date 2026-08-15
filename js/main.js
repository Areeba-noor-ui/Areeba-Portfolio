/* =========================================================
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   CUSTOM CURSOR
========================================================= */

const cursor =
    document.querySelector(".cursor");

const cursorFollower =
    document.querySelector(".cursor-follower");


let mouseX = 0;
let mouseY = 0;

let followerX = 0;
let followerY = 0;


document.addEventListener("mousemove", event => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

});


function animateCursor() {

    followerX +=
        (mouseX - followerX) * 0.12;

    followerY +=
        (mouseY - followerY) * 0.12;


    cursorFollower.style.left =
        `${followerX}px`;

    cursorFollower.style.top =
        `${followerY}px`;


    requestAnimationFrame(animateCursor);

}


animateCursor();


/* =========================================================
   INTERACTIVE CURSOR
========================================================= */

const interactiveElements =
    document.querySelectorAll(
        "a, button, .magnetic"
    );


interactiveElements.forEach(element => {

    element.addEventListener("mouseenter", () => {

        cursorFollower.style.width = "48px";
        cursorFollower.style.height = "48px";
        cursorFollower.style.borderColor =
            "rgba(200, 169, 138, 0.8)";

    });


    element.addEventListener("mouseleave", () => {

        cursorFollower.style.width = "32px";
        cursorFollower.style.height = "32px";
        cursorFollower.style.borderColor =
            "rgba(255, 255, 255, 0.5)";

    });

});