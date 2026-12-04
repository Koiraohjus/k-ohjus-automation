import client from "prom-client";

export const contactsCreatedCounter = new client.Counter({
  name: "contacts_created_total",
  help: "Total contacts created",
});

export const contactsCompletedCounter = new client.Counter({
  name: "contacts_completed_total",
  help: "Total contacts completed",
});

export const adminLoginsCounter = new client.Counter({
  name: "admin_logins_total",
  help: "Total admin logins",
});

export const emailsSentCounter = new client.Counter({
  name: "emails_sent_total",
  help: "Total emails sent",
});

export {client}