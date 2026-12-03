import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface ContactData {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
}

export const sendContactNotification = async (
  contact: ContactData
) => {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: process.env.NOTIFICATION_EMAIL!,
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

  try{
  console.log("Sending confirmation to:", contact.email);
  const result = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: contact.email,
    subject: "Kiitos yhteydenotostasi",
    html: `
      <h2>Kiitos yhteydenotostasi!</h2>

      <p>Hei ${contact.name},</p>

      <p>
        Olemme vastaanottaneet viestisi ja palaamme asiaan
        mahdollisimman pian.
      </p>

      <p>Ystävällisin terveisin,<br>
      K-Ohjus Automation</p>
    `,
  });
    console.log(result);
  }catch (error){
    console.error("Confirmation email error:", error);
  }
};
