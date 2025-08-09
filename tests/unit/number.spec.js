import { add } from '@/helpers/number.js';
import { describe, expect, it} from 'vitest'

describe('Number functions', () => {
  it('should add two numbers', () => {
    const a = 1
    const b = 2
    expect(add(a, b)).toBe(3);
  });

  it('should return 0 when one param is missing', () => {
    expect(add(-1)).toBe(0);
  });
})
