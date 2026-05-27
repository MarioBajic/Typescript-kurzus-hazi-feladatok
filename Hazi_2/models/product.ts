export interface IProduct {
  getId(): string;
  getName(): string;
  getPrice(): number;
}

export class Product implements IProduct {
  constructor(
    private id: string,
    private name: string,
    private price: number,
    private description?: string
  ) {}

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getPrice(): number {
    return this.price;
  }

  getDescription(): string | undefined {
    return this.description;
  }
}