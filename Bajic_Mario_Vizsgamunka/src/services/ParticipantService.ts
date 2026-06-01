import type { IParticipantService } from "../interfaces/IParticipantService";
import { Participant } from "../models/Participant";

export class ParticipantService implements IParticipantService {
  private participants: Participant[] = [];

  createParticipant(participant: Participant): void {
    this.participants.push(participant);
  }

  getParticipantById(id: string): Participant | undefined {
    return this.participants.find(participant => participant.getId() === id);
  }

  getAllParticipants(): Participant[] {
    return this.participants;
  }
}