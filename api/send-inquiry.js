import nodemailer from "nodemailer";

const allowedTopics = new Set(["Tourism inquiry", "Visitor feedback"]);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method not allowed." });
    }

    const sender = process.env.GMAIL_USER;
    const appPassword = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.GMAIL_TO || sender;

    if (!sender || !appPassword) {
        console.error("Inquiry email is not configured in the deployment environment.");
        return res.status(503).json({
            error: "Email delivery is not configured yet. Please try again later.",
        });
    }

    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({ error: "Please submit a valid inquiry." });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const topic = typeof body.topic === "string" ? body.topic : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const website = typeof body.website === "string" ? body.website.trim() : "";

    if (website) {
        return res.status(400).json({ error: "Unable to process this inquiry." });
    }

    if (
        name.length < 1 ||
        name.length > 100 ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !allowedTopics.has(topic) ||
        message.length < 1 ||
        message.length > 5000
    ) {
        return res.status(400).json({
            error: "Check your name, email, topic, and message, then try again.",
        });
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: sender, pass: appPassword.replace(/\s/g, "") },
    });

    try {
        await transporter.sendMail({
            from: { name: "Butuan Heritage Guide", address: sender },
            to: recipient,
            replyTo: email,
            subject: `[Butuan Heritage] ${topic}`,
            text: [
                `Name: ${name}`,
                `Email: ${email}`,
                `Topic: ${topic}`,
                "",
                message,
            ].join("\n"),
        });

        return res.status(200).json({ message: "Your message has been sent. Thank you!" });
    } catch (error) {
        console.error("Inquiry email delivery failed.", error);
        return res.status(502).json({
            error: "We could not deliver your message right now. Please try again later.",
        });
    }
}
