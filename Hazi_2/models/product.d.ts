export interface IProduct {
    getId(): string;
    getName(): string;
    getPrice(): number;
}
export declare class Product implements IProduct {
    private id;
    private name;
    private price;
    private description?;
    constructor(id: string, name: string, price: number, description?: string | undefined);
    getId(): string;
    getName(): string;
    getPrice(): number;
    getDescription(): string | undefined;
}
//# sourceMappingURL=product.d.ts.map