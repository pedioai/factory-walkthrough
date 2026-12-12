import { expect, test } from 'bun:test';
import { greet } from './greet';

test('greet', () => {
  expect(greet('Ada')).toBe('Hello, Ada!');
});

test('trims leading and trailing spaces', () => {
  expect(greet('  Ada  ')).toBe('Hello, Ada!');
});

test('trims tabs and newlines at the boundaries', () => {
  expect(greet('\t\nAda\n\t')).toBe('Hello, Ada!');
});

test('uses friend for empty and whitespace-only names', () => {
  expect(greet('')).toBe('Hello, friend!');
  expect(greet(' \t\n ')).toBe('Hello, friend!');
});

test('preserves internal spaces', () => {
  expect(greet('Ada Lovelace')).toBe('Hello, Ada Lovelace!');
});

test('preserves casing', () => {
  expect(greet('aDA Lovelace')).toBe('Hello, aDA Lovelace!');
});
