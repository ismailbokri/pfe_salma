const nodemailer = require("nodemailer");

const sendEmail = (emailData) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        requireTLS: true,
        auth: {
            user: process.env.EMAIL_FROM,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    return transporter
        .sendMail(emailData)
        .then((info) => console.log(`Message sent: ${info.response}`))
        .catch((err) => console.log(`Problem sending email: ${err.message}`));
};

module.exports = {
    sendEmail,
};