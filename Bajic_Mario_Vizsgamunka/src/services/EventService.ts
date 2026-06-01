import type { IEventService } from "../interfaces/IEventService";
import { Event, EventType } from "../models/Event";
import { Participant } from "../models/Participant";
import { Log } from "../decorators/Log";

export class EventService implements IEventService {
  private events: Event[] = [];

  @Log
  async createEvent(event: Event): Promise<void> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      this.events.push(event);
      console.log("Rendezvény sikeresen létrehozva.");
    } catch (error) {
      console.log("Hiba történt a rendezvény létrehozásakor.");
    }
  }

  updateEvent(
    id: string,
    name: string,
    location: string,
    date: string,
    type: EventType
  ): void {
    const event = this.getEventById(id);

    if (event) {
      event.updateEvent(name, location, date, type);
      console.log("Rendezvény sikeresen módosítva.");
    } else {
      console.log("Rendezvény nem található.");
    }
  }

  deleteEvent(id: string): void {
    this.events = this.events.filter(event => event.getId() !== id);
    console.log("Rendezvény törölve.");
  }

  getEventById(id: string): Event | undefined {
    return this.events.find(event => event.getId() === id);
  }

  getAllEvents(): Event[] {
    return this.events;
  }

  getEventsByType(type: EventType): Event[] {
    return this.events.filter(event => event.getType() === type);
  }

  addParticipantToEvent(eventId: string, participant: Participant): void {
    const event = this.getEventById(eventId);

    if (event) {
      event.addParticipant(participant);
      console.log(`${participant.getName()} hozzáadva a rendezvényhez.`);
    } else {
      console.log("Rendezvény nem található.");
    }
  }

  removeParticipantFromEvent(eventId: string, participantId: string): void {
    const event = this.getEventById(eventId);

    if (event) {
      event.removeParticipant(participantId);
      console.log("Résztvevő eltávolítva a rendezvényről.");
    } else {
      console.log("Rendezvény nem található.");
    }
  }
}