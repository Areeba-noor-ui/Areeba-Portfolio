/* =====================================================
   CONTACT API
   Vercel Serverless Function
===================================================== */

const { Resend } = require("resend");


/* =====================================================
   RESEND
===================================================== */

const resend = new Resend(
    process.env.RESEND_API_KEY
);


/* =====================================================
   API HANDLER
===================================================== */

module.exports = async function handler(req, res) {

    /* -------------------------------------------------
       ONLY ALLOW POST
    ------------------------------------------------- */

    if (req.method !== "POST") {

        return res.status(405).json({
            success: false,
            message: "Method not allowed."
        });

    }


    try {

        /* ---------------------------------------------
           GET FORM DATA
        --------------------------------------------- */

        const {
            name,
            email,
            subject,
            message
        } = req.body || {};


        /* ---------------------------------------------
           VALIDATION
        --------------------------------------------- */

        if (
            !name ||
            !email ||
            !subject ||
            !message
        ) {

            return res.status(400).json({
                success: false,
                message: "Please complete all fields."
            });

        }


        /* ---------------------------------------------
           CLEAN DATA
        --------------------------------------------- */

        const cleanName =
            String(name).trim();

        const cleanEmail =
            String(email).trim();

        const cleanSubject =
            String(subject).trim();

        const cleanMessage =
            String(message).trim();


        /* ---------------------------------------------
           EMAIL VALIDATION
        --------------------------------------------- */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailPattern.test(cleanEmail)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid email address."
            });

        }


        /* ---------------------------------------------
           LENGTH PROTECTION
        --------------------------------------------- */

        if (
            cleanName.length > 100 ||
            cleanEmail.length > 150 ||
            cleanSubject.length > 200 ||
            cleanMessage.length > 5000
        ) {

            return res.status(400).json({
                success: false,
                message: "One or more fields are too long."
            });

        }


        /* ---------------------------------------------
           SEND EMAIL
        --------------------------------------------- */

        const { data, error } =
            await resend.emails.send({

                /*
                 * For initial testing, Resend provides
                 * onboarding@resend.dev.
                 *
                 * Later we'll replace this with your
                 * verified domain/email.
                 */

                from:
                    "Portfolio Contact <onboarding@resend.dev>",


                /*
                 * YOUR EMAIL GOES HERE
                 */

                to: [
                    process.env.CONTACT_EMAIL
                ],


                /*
                 * Email subject
                 */

                subject:
                    `Portfolio Contact: ${cleanSubject}`,


                /*
                 * Email content
                 */

                html: `

                    <div style="
                        font-family: Arial, sans-serif;
                        max-width: 650px;
                        margin: 0 auto;
                        padding: 30px;
                        color: #222;
                    ">

                        <h2 style="
                            margin-bottom: 25px;
                        ">
                            New Portfolio Message
                        </h2>


                        <p>
                            Someone contacted you
                            through your portfolio.
                        </p>


                        <hr style="
                            border: none;
                            border-top: 1px solid #ddd;
                            margin: 25px 0;
                        ">


                        <p>
                            <strong>Name:</strong>
                            ${escapeHtml(cleanName)}
                        </p>


                        <p>
                            <strong>Email:</strong>
                            ${escapeHtml(cleanEmail)}
                        </p>


                        <p>
                            <strong>Subject:</strong>
                            ${escapeHtml(cleanSubject)}
                        </p>


                        <p>
                            <strong>Message:</strong>
                        </p>


                        <div style="
                            padding: 18px;
                            background: #f5f5f5;
                            border-left: 3px solid #a67c59;
                            line-height: 1.7;
                        ">
                            ${escapeHtml(cleanMessage)}
                        </div>


                        <p style="
                            margin-top: 30px;
                            color: #888;
                            font-size: 13px;
                        ">
                            Sent from your portfolio
                            contact form.
                        </p>

                    </div>

                `

            });


        /* ---------------------------------------------
           RESEND ERROR
        --------------------------------------------- */

        if (error) {

            console.error(
                "Resend error:",
                error
            );

            return res.status(500).json({
                success: false,
                message:
                    "Unable to send your message."
            });

        }


        /* ---------------------------------------------
           SUCCESS
        --------------------------------------------- */

        return res.status(200).json({

            success: true,

            message:
                "Message sent successfully.",

            id:
                data?.id || null

        });


    } catch (error) {

        /* ---------------------------------------------
           UNEXPECTED ERROR
        --------------------------------------------- */

        console.error(
            "Contact API error:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                "Something went wrong. Please try again."

        });

    }

};


/* =====================================================
   HTML ESCAPE
   Prevents user input from becoming HTML.
===================================================== */

function escapeHtml(value) {

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}