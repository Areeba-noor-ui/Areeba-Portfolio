import { Resend } from "resend";

export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed."
        });
    }

    try {

        /* =================================================
           CHECK API KEY
        ================================================= */

        if (!process.env.RESEND_API_KEY) {

            console.error(
                "RESEND_API_KEY is not configured."
            );

            return res.status(500).json({
                success: false,
                message: "Email service is not configured."
            });
        }


        const resend =
            new Resend(process.env.RESEND_API_KEY);


        /* =================================================
           GET FORM DATA
        ================================================= */

        const {
            name,
            email,
            subject,
            message
        } = req.body || {};


        /* =================================================
           VALIDATION
        ================================================= */

        if (
            !name ||
            !email ||
            !subject ||
            !message
        ) {

            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });

        }


        /* =================================================
           SEND EMAIL
        ================================================= */

        const { data, error } =
            await resend.emails.send({

                from:
                    "Portfolio <onboarding@resend.dev>",

                to: [
                    "areebanoor5687@gmail.com"
                ],

                replyTo: email,

                subject:
                    `Portfolio Contact: ${subject}`,

                html: `
                    <div style="
                        font-family: Arial, sans-serif;
                        line-height: 1.6;
                        color: #222;
                    ">

                        <h2>
                            New Portfolio Message
                        </h2>

                        <p>
                            <strong>Name:</strong>
                            ${name}
                        </p>

                        <p>
                            <strong>Email:</strong>
                            ${email}
                        </p>

                        <p>
                            <strong>Subject:</strong>
                            ${subject}
                        </p>

                        <p>
                            <strong>Message:</strong>
                        </p>

                        <p>
                            ${message}
                        </p>

                    </div>
                `
            });


        /* =================================================
           RESEND ERROR
        ================================================= */

        if (error) {

            console.error(
                "Resend error:",
                error
            );

            return res.status(500).json({
                success: false,
                message: "Unable to send message."
            });

        }


        /* =================================================
           SUCCESS
        ================================================= */

        console.log(
            "Email sent successfully:",
            data
        );

        return res.status(200).json({
            success: true,
            message: "Message sent successfully."
        });


    } catch (error) {

        console.error(
            "Contact API error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Something went wrong."
        });

    }

}