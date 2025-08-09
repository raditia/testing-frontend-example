<template>
  <div class="dropdown" :data-testid="testId">
    <label v-if="label" :for="id" class="dropdown-label">{{ label }}</label>
    <select 
      :id="id"
      :value="modelValue"
      :disabled="disabled"
      :data-testid="`${testId}-select`"
      class="dropdown-select"
      @change="handleChange"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option 
        v-for="option in options" 
        :key="getOptionValue(option)"
        :value="getOptionValue(option)"
        :data-testid="`${testId}-option-${getOptionValue(option)}`"
      >
        {{ getOptionLabel(option) }}
      </option>
    </select>
  </div>
</template>

<script>
export default {
  name: 'BaseDropdown',
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    options: {
      type: Array,
      required: true
    },
    label: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: 'Select an option'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    testId: {
      type: String,
      default: 'base-dropdown'
    },
    valueKey: {
      type: String,
      default: 'value'
    },
    labelKey: {
      type: String,
      default: 'label'
    }
  },
  emits: ['update:modelValue', 'change'],
  computed: {
    id() {
      return `dropdown-${this.testId}`;
    }
  },
  methods: {
    handleChange(event) {
      const value = event.target.value;
      this.$emit('update:modelValue', value);
      this.$emit('change', value);
    },
    getOptionValue(option) {
      return typeof option === 'object' ? option[this.valueKey] : option;
    },
    getOptionLabel(option) {
      return typeof option === 'object' ? option[this.labelKey] : option;
    }
  }
}
</script>

<style scoped>
.dropdown {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dropdown-label {
  font-weight: 500;
  color: #333;
}

.dropdown-select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  background-color: white;
  cursor: pointer;
}

.dropdown-select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.dropdown-select:disabled {
  background-color: #f8f9fa;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
