export function greet(name: string): string {
  const normalizedName = name.trim() || 'friend';
  return `Hello, ${normalizedName}!`;
}
