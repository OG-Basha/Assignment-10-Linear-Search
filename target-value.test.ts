import { expect, test } from 'vitest';
import { findNumber, numbers } from './target-value';

test('finds 694.76 at index 999', () => {
    expect(findNumber(numbers, 694.76)).toBe(999);
});

test('returns undefined when the target is missing', () => {
    expect(findNumber(numbers, -1)).toBeUndefined();
});

