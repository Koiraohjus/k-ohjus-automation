import client from "prom-client";

export const contactsCreatedCounter = new client.Counter({
  name: "contacts_created_total",
  help: "Total contacts created",
});

export const contactsCompletedCounter = new client.Counter({
  name: "contacts_completed_total",
  help: "Total contacts completed",
});