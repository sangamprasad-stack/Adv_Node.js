// Placeholder: integrate with a real provider (SendGrid, SES) later.
const sendEmail = async ({ to, subject, text }) => {
  console.log(`Email -> To: ${to} | Subject: ${subject} | Text: ${text}`);
};

module.exports = { sendEmail };