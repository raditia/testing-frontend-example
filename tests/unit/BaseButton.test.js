import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import BaseButton from '@/components/BaseButton.vue';

describe('BaseButton Component', () => {
  
  // Test 1: Basic rendering with default props
  it('renders with default text and properties', () => {
    const wrapper = mount(BaseButton);
    
    expect(wrapper.text()).toBe('Button');
    expect(wrapper.classes()).toContain('btn');
    expect(wrapper.attributes('data-testid')).toBe('base-button');
  });

  // Test 2: Custom text prop
  it('displays custom text when text prop is provided', () => {
    const wrapper = mount(BaseButton, {
      props: {
        text: 'Click Me'
      }
    });
    
    expect(wrapper.text()).toBe('Click Me');
  });

  // Test 3: Disabled state
  it('becomes disabled when disabled prop is true', () => {
    const wrapper = mount(BaseButton, {
      props: {
        disabled: true
      }
    });
    
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.classes()).toContain('btn-disabled');
  });

  // Test 4: Click event emission
  it('emits click event when button is clicked', async () => {
    const wrapper = mount(BaseButton);
    
    await wrapper.trigger('click');
    
    expect(wrapper.emitted('click')).toHaveLength(1);
  });

  // Test 5: Disabled button doesn't emit click
  it('does not emit click event when button is disabled', async () => {
    const wrapper = mount(BaseButton, {
      props: {
        disabled: true
      }
    });
    
    await wrapper.trigger('click');
    
    expect(wrapper.emitted('click')).toBeFalsy();
  });

  // Test 6: Custom test ID
  it('applies custom test ID when provided', () => {
    const wrapper = mount(BaseButton, {
      props: {
        testId: 'my-custom-button'
      }
    });
    
    expect(wrapper.attributes('data-testid')).toBe('my-custom-button');
  });
});
