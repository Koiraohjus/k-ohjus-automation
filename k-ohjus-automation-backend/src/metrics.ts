import client from "prom-client";

export const contactCounter = new client.Counter({
  name: "contacts_created_total",
  help: "Total contacts created",
});