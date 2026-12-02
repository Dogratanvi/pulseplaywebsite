import sgMail from "@sendgrid/mail";

const sendEmail = (text: any, email: any, subject: any) => {
  console.log(text, email, subject);

  sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

  const msg = {
    to: email,
    from: "info@pulseplaydigital.com",
    subject: subject,
    html: text,
  };

  sgMail
    .send(msg)
    .then((response: any) => {
      console.log(response);
    })
    .catch((error: any) => {
      console.error(error);
    });
};

export default sendEmail;

