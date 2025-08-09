import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SimpleCounter from '@/components/SimpleCounter.vue';

describe('SimpleCounter Component', () => {

  // Test 1: Basic rendering
  it('renders with default initial value of 0', () => {
    const wrapper = mount(SimpleCounter);
    
    expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('0');
  });

  // Test 2: Custom initial value
  it('renders with custom initial value', () => {
    const wrapper = mount(SimpleCounter, {
      props: {
        initialValue: 5
      }
    });
    
    expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('5');
  });

  // Test 3: Increment functionality
  it('increments count when increment button is clicked', async () => {
    const wrapper = mount(SimpleCounter);
    
    await wrapper.find('[data-testid="increment-button"]').trigger('click');
    
    expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('1');
  });

  // Test 4: Decrement functionality
  it('decrements count when decrement button is clicked', async () => {
    const wrapper = mount(SimpleCounter, {
      props: {
        initialValue: 5
      }
    });
    
    await wrapper.find('[data-testid="decrement-button"]').trigger('click');
    
    expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('4');
  });

  // Test 5: Event emission
  it('emits countChanged event when count changes', async () => {
    const wrapper = mount(SimpleCounter);
    
    await wrapper.find('[data-testid="increment-button"]').trigger('click');
    
    expect(wrapper.emitted('countChanged')).toHaveLength(1);
    expect(wrapper.emitted('countChanged')[0]).toEqual([1]);
  });

  // Test 6: Multiple operations
  it('handles multiple increment and decrement operations', async () => {
    const wrapper = mount(SimpleCounter);
    
    // Increment 3 times
    await wrapper.find('[data-testid="increment-button"]').trigger('click');
    await wrapper.find('[data-testid="increment-button"]').trigger('click');
    await wrapper.find('[data-testid="increment-button"]').trigger('click');
    
    expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('3');
    
    // Decrement once
    await wrapper.find('[data-testid="decrement-button"]').trigger('click');
    
    expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('2');
  });

  // Test 7: Custom test ID
  it('applies custom test ID when provided', () => {
    const wrapper = mount(SimpleCounter, {
      props: {
        testId: 'my-counter'
      }
    });
    
    expect(wrapper.find('[data-testid="my-counter"]').exists()).toBe(true);
  });
});