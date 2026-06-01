"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParticipantService = void 0;
class ParticipantService {
    constructor() {
        this.participants = [];
    }
    createParticipant(participant) {
        this.participants.push(participant);
    }
    getParticipantById(id) {
        return this.participants.find(participant => participant.getId() === id);
    }
    getAllParticipants() {
        return this.participants;
    }
}
exports.ParticipantService = ParticipantService;
