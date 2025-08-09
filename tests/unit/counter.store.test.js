import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useCounterStore } from '@/stores/counter';

describe('Counter Store', () => {
  beforeEach(() => {
    // Create fresh Pinia instance for each test
    setActivePinia(createPinia());
  });

  // Test 1: Initial state
  it('initializes with count of zero', () => {
    const counter = useCounterStore();
    
    expect(counter.count).toBe(0);
  });

  // Test 2: Increment action
  it('increments count by 1', () => {
    const counter = useCounterStore();
    
    counter.increment();
    
    expect(counter.count).toBe(1);
    
    // Test multiple increments
    counter.increment();
    counter.increment();
    
    expect(counter.count).toBe(3);
  });

  // Test 3: Decrement action
  it('decrements count by 1', () => {
    const counter = useCounterStore();
    counter.count = 5; // Set initial value
    
    counter.decrement();
    
    expect(counter.count).toBe(4);
  });

  // Test 4: Reset action
  it('resets count to zero', () => {
    const counter = useCounterStore();
    counter.count = 10; // Set some value
    
    counter.reset();
    
    expect(counter.count).toBe(0);
  });

  // Test 5: Add action
  it('adds specific amount to count', () => {
    const counter = useCounterStore();
    
    counter.add(5);
    expect(counter.count).toBe(5);
    
    counter.add(3);
    expect(counter.count).toBe(8);
  });

  // Test 6: Double count getter
  it('calculates double count correctly', () => {
    const counter = useCounterStore();
    
    counter.count = 5;
    expect(counter.doubleCount).toBe(10);
    
    counter.count = 0;
    expect(counter.doubleCount).toBe(0);
  });

  // Test 7: Even number checker getter
  it('checks if count is even', () => {
    const counter = useCounterStore();
    
    counter.count = 4;
    expect(counter.isEven).toBe(true);
    
    counter.count = 3;
    expect(counter.isEven).toBe(false);
    
    counter.count = 0;
    expect(counter.isEven).toBe(true);
  });
});