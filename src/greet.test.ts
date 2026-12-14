import { expect, test } from 'bun:test';
import { greet } from './greet';

test('greets a trimmed name', () => {
  expect(greet('World')).toBe('Hello, World!');
});

test('trims leading and trailing whitespace', () => {
  expect(greet('  World  ')).toBe('Hello, World!');
  expect(greet('\tWorld\n')).toBe('Hello, World!');
});

test('leaves an already-trimmed name unchanged', () => {
  expect(greet('World')).toBe('Hello, World!');
});

test('uses a friendly fallback for empty or whitespace-only names', () => {
  expect(greet('')).toBe('Hello, friend!');
  expect(greet(' \t\n ')).toBe('Hello, friend!');
});

test('preserves internal whitespace and letter case', () => {
  expect(greet('  Mary Jane  ')).toBe('Hello, Mary Jane!');
  expect(greet('  mIxEd CaSe  ')).toBe('Hello, mIxEd CaSe!');
});
