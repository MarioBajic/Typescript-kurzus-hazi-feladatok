"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const Log_1 = require("../decorators/Log");
class EventService {
    constructor() {
        this.events = [];
    }
    async createEvent(event) {
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            this.events.push(event);
            console.log("Rendezvény sikeresen létrehozva.");
        }
        catch (error) {
            console.log("Hiba történt a rendezvény létrehozásakor.");
        }
    }
    updateEvent(id, name, location, date, type) {
        const event = this.getEventById(id);
        if (event) {
            event.updateEvent(name, location, date, type);
            console.log("Rendezvény sikeresen módosítva.");
        }
        else {
            console.log("Rendezvény nem található.");
        }
    }
    deleteEvent(id) {
        this.events = this.events.filter(event => event.getId() !== id);
        console.log("Rendezvény törölve.");
    }
    getEventById(id) {
        return this.events.find(event => event.getId() === id);
    }
    getAllEvents() {
        return this.events;
    }
    getEventsByType(type) {
        return this.events.filter(event => event.getType() === type);
    }
    addParticipantToEvent(eventId, participant) {
        const event = this.getEventById(eventId);
        if (event) {
            event.addParticipant(participant);
            console.log(`${participant.getName()} hozzáadva a rendezvényhez.`);
        }
        else {
            console.log("Rendezvény nem található.");
        }
    }
    removeParticipantFromEvent(eventId, participantId) {
        const event = this.getEventById(eventId);
        if (event) {
            event.removeParticipant(participantId);
            console.log("Résztvevő eltávolítva a rendezvényről.");
        }
        else {
            console.log("Rendezvény nem található.");
        }
    }
}
exports.EventService = EventService;
__decorate([
    Log_1.Log
], EventService.prototype, "createEvent", null);
