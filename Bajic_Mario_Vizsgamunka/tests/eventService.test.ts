import { Event, EventType } from "../src/models/Event";
import { EventService } from "../src/services/EventService";

test("Rendezvény létrehozása", async () => {
  const eventService = new EventService();

  const event = new Event(
    "e1",
    "Teszt Rendezvény",
    "Budapest",
    "2026-06-01",
    EventType.Other
  );

  await eventService.createEvent(event);

  expect(eventService.getAllEvents().length).toBe(1);
});

test("Rendezvény keresése ID alapján", async () => {
  const eventService = new EventService();

  const event = new Event(
    "e1",
    "Teszt Rendezvény",
    "Budapest",
    "2026-06-01",
    EventType.Other
  );

  await eventService.createEvent(event);

  expect(eventService.getEventById("e1")).toBeDefined();
});