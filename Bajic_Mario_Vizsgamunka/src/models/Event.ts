import { Participant } from "./Participant";

export enum EventType {
  Festival = "Fesztivál",
  Concert = "Koncert",
  Birthday = "Születésnap",
  Family = "Családi rendezvény",
  Other = "Egyéb"
}

export class Event {
  private participants: Participant[] = [];

  constructor(
    private id: string,
    private name: string,
    private location: string,
    private date: string,
    private type: EventType
  ) {}

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getLocation(): string {
    return this.location;
  }

  getDate(): string {
    return this.date;
  }

  getType(): EventType {
    return this.type;
  }

  getParticipants(): Participant[] {
    return this.participants;
  }

  updateEvent(name: string, location: string, date: string, type: EventType): void {
    this.name = name;
    this.location = location;
    this.date = date;
    this.type = type;
  }

  addParticipant(participant: Participant): void {
    this.participants.push(participant);
  }

  removeParticipant(participantId: string): void {
    this.participants = this.participants.filter(
      participant => participant.getId() !== participantId
    );
  }
}