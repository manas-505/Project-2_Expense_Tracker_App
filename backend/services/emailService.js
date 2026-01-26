exports.sendMail = async (toEmail, resetLink) => {
    await tranEmailApi.sendTransacEmail({
        sender: {
            email: "ms.manasmandal@gmail.com",
            name: "Expense Tracker"
        },
        to: [{ email: toEmail }],
        subject: "Reset your password",
        htmlContent: `
            <p>Click below to reset your password:</p>
            <a href="${resetLink}">${resetLink}</a>
        `
    });
};





const SibApiV3Sdk = require('sib-api-v3-sdk');

const client = SibApiV3Sdk.ApiClient.instance;
const apiKey = client.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY;

const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

exports.sendMail = async (toEmail) => {
    await tranEmailApi.sendTransacEmail({
        sender: {
            email: "your_verified_email@gmail.com",
            name: "Expense Tracker"
        },
        to: [{
            email: toEmail
        }],
        subject: "Password Reset",
        htmlContent: "<p>This is a dummy password reset email.</p>"
    });
};


