import { Event, EventType } from "../models/Event";

export interface IEventService {
  createEvent(event: Event): Promise<void>;
  updateEvent(
    id: string,
    name: string,
    location: string,
    date: string,
    type: EventType
  ): void;
  deleteEvent(id: string): void;
  getEventById(id: string): Event | undefined;
  getAllEvents(): Event[];
  getEventsByType(type: EventType): Event[];
}