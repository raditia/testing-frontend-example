<template>
  <button 
    :class="['btn', { 'btn-disabled': disabled }]"
    :disabled="disabled"
    :data-testid="testId"
    @click="handleClick"
  >
    {{ text }}
  </button>
</template>

<script>
export default {
  name: 'BaseButton',
  props: {
    disabled: {
      type: Boolean,
      default: false
    },
    text: {
      type: String,
      default: 'Button'
    },
    testId: {
      type: String,
      default: 'base-button'
    }
  },
  emits: ['click'],
  methods: {
    handleClick(event) {
      if (!this.disabled) {
        this.$emit('click', event);
      }
    }
  }
}
</script>

<style scoped>
.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  background-color: #007bff;
  color: white;
  min-width: 80px;
}

.btn:hover:not(.btn-disabled) {
  background-color: #0056b3;
}

.btn-disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background-color: #6c757d;
}
</style>
