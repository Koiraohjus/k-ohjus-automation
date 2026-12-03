import nodemailer from "nodemailer";

export interface ContactData {
   name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
}

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
console.log(process.env.EMAIL_USER)
console.log(process.env.EMAIL_PASS?.length)
transporter.verify((error) => {
  if (error) {
    console.error("VERIFY:", error);
  } else {
    console.log("SMTP READY");
  }
})

export const sendContactNotification = async (
  contact: ContactData
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL,
    subject: "Uusi yhteydenotto verkkosivuilta",
    html: `
      <h2>Uusi yhteydenotto</h2>

      <p><strong>Nimi:</strong> ${contact.name}</p>
      <p><strong>Yritys:</strong> ${contact.company}</p>
      <p><strong>Puhelin:</strong> ${contact.phone}</p>
      <p><strong>Sähköposti:</strong> ${contact.email}</p>

      <p><strong>Viesti:</strong></p>
      <p>${contact.message}</p>
    `,
  });
};

export const sendConfirmationEmail = async (
  contact: ContactData
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: contact.email,
    subject: "Kiitos yhteydenotostasi",
    html: `
      <h2>Kiitos yhteydenotostasi!</h2>

      <p>Hei ${contact.name},</p>

      <p>
        Olemme vastaanottaneet viestisi ja palaamme asiaan
        mahdollisimman pian.
      </p>

      <p><strong>Lähettämäsi tiedot:</strong></p>

      <p>Nimi: ${contact.name}</p>
      <p>Yritys: ${contact.company}</p>
      <p>Puhelin: ${contact.phone}</p>
      <p>Sähköposti: ${contact.email}</p>
      <p><strong>Viestisi:</strong></p>

      <blockquote style="border-left: 4px solid #ccc; padding-left: 12px; margin-left: 0;">
        ${contact.message}
      </blockquote>

      <p>
        Ystävällisin terveisin,<br>
        K-Ohjus Automation
      </p>
    `,
  });
};