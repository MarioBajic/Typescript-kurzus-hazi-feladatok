import { Participant } from "../models/Participant";

export interface IParticipantService {
  createParticipant(participant: Participant): void;
  getParticipantById(id: string): Participant | undefined;
  getAllParticipants(): Participant[];
}