import { sum } from './helpers';
import { test, expect } from 'vitest';

test('sum', () => {
  expect(sum(1, 2)).toBe(3);
});
