import nodemailer from "nodemailer";

export interface ContactData {
   name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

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