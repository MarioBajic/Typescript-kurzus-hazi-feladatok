export function Log(
  target: unknown,
  propertyKey: string,
  descriptor: PropertyDescriptor
): void {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: unknown[]) {
    console.log(`Metódus meghívva: ${propertyKey}`);
    return originalMethod.apply(this, args);
  };
}