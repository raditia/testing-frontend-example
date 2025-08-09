<template>
  <div>
    <h2>Welcome to Vue Integration Test Project</h2>
    <BaseButton text="Click me" @click="handleButtonClick" />
    <BaseDropdown 
      v-model="selectedOption"
      :options="dropdownOptions"
      label="Choose an option"
    />
    <BaseInput v-model="inputValue" label="Enter text" placeholder="Type something..." />
  </div>
</template>

<script>
import BaseButton from '@/components/BaseButton.vue';
import BaseDropdown from '@/components/BaseDropdown.vue';
import BaseInput from '@/components/BaseInput.vue';

export default {
  name: 'Home',
  components: {
    BaseButton,
    BaseDropdown,
    BaseInput
  },
  data() {
    return {
      selectedOption: '',
      inputValue: '',
      dropdownOptions: [
        { label: 'Option 1', value: '1' },
        { label: 'Option 2', value: '2' },
        { label: 'Option 3', value: '3' }
      ]
    };
  },
  methods: {
    handleButtonClick() {
      console.log('Button clicked');
    }
  }
};
</script>

<style scoped>
</style>

