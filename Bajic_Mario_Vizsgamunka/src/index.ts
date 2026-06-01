import { Event, EventType } from "./models/Event";
import { Participant } from "./models/Participant";
import { EventService } from "./services/EventService";
import { ParticipantService } from "./services/ParticipantService";

async function main(): Promise<void> {
  const eventService = new EventService();
  const participantService = new ParticipantService();

  const festival = new Event(
    "e1",
    "Nyári Zenei Fesztivál",
    "Budapest Park",
    "2026-07-15",
    EventType.Festival
  );

  const concert = new Event(
    "e2",
    "Rock Koncert",
    "Akvárium Klub",
    "2026-08-10",
    EventType.Concert
  );

  await eventService.createEvent(festival);
  await eventService.createEvent(concert);

  const participant1 = new Participant("p1", "Kiss Péter", "peter@email.com");
  const participant2 = new Participant("p2", "Nagy Anna", "anna@email.com");

  participantService.createParticipant(participant1);
  participantService.createParticipant(participant2);

  eventService.addParticipantToEvent("e1", participant1);
  eventService.addParticipantToEvent("e1", participant2);

  console.log("Összes rendezvény:");
  console.log(eventService.getAllEvents());

  console.log("Fesztivál típusú rendezvények:");
  console.log(eventService.getEventsByType(EventType.Festival));

  console.log("Rendezvény résztvevői:");
  console.log(festival.getParticipants());

  eventService.updateEvent(
    "e2",
    "Módosított Rock Koncert",
    "Papp László Aréna",
    "2026-08-20",
    EventType.Concert
  );

  eventService.removeParticipantFromEvent("e1", "p2");

  eventService.deleteEvent("e2");

  console.log("Végső rendezvénylista:");
  console.log(eventService.getAllEvents());
}

main();