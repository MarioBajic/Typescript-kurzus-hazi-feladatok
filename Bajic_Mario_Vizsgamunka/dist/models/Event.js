"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Event = exports.EventType = void 0;
var EventType;
(function (EventType) {
    EventType["Festival"] = "Fesztiv\u00E1l";
    EventType["Concert"] = "Koncert";
    EventType["Birthday"] = "Sz\u00FClet\u00E9snap";
    EventType["Family"] = "Csal\u00E1di rendezv\u00E9ny";
    EventType["Other"] = "Egy\u00E9b";
})(EventType || (exports.EventType = EventType = {}));
class Event {
    constructor(id, name, location, date, type) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.date = date;
        this.type = type;
        this.participants = [];
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getLocation() {
        return this.location;
    }
    getDate() {
        return this.date;
    }
    getType() {
        return this.type;
    }
    getParticipants() {
        return this.participants;
    }
    updateEvent(name, location, date, type) {
        this.name = name;
        this.location = location;
        this.date = date;
        this.type = type;
    }
    addParticipant(participant) {
        this.participants.push(participant);
    }
    removeParticipant(participantId) {
        this.participants = this.participants.filter(participant => participant.getId() !== participantId);
    }
}
exports.Event = Event;
