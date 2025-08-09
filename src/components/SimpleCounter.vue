<template>
  <div class="counter" :data-testid="testId">
    <div class="counter-display" data-testid="counter-value">
      {{ count }}
    </div>
    <div class="counter-buttons">
      <BaseButton 
        text="+" 
        test-id="increment-button"
        @click="increment"
      />
      <BaseButton 
        text="-" 
        test-id="decrement-button"
        @click="decrement"
      />
    </div>
  </div>
</template>

<script>
import BaseButton from './BaseButton.vue';

export default {
  name: 'SimpleCounter',
  components: {
    BaseButton
  },
  props: {
    initialValue: {
      type: Number,
      default: 0
    },
    testId: {
      type: String,
      default: 'simple-counter'
    }
  },
  emits: ['countChanged'],
  data() {
    return {
      count: this.initialValue
    };
  },
  methods: {
    increment() {
      this.count++;
      this.$emit('countChanged', this.count);
    },
    decrement() {
      this.count--;
      this.$emit('countChanged', this.count);
    }
  }
};
</script>

<style scoped>
.counter {
  display: inline-block;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: center;
  background-color: #f9f9f9;
}

.counter-display {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.counter-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
</style>