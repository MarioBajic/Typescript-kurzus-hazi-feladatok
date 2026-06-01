export class Participant {
  constructor(
    private id: string,
    private name: string,
    private email: string
  ) {}

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email;
  }
}