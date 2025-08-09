<template>
  <div data-testid="form-demo">
    <h2>Form Demo - Testing Examples</h2>
    
    <!-- Counter Section -->
    <section class="section" data-testid="counter-section">
      <h3>Counter Demo</h3>
      <div class="counter-display" data-testid="counter-display">
        Count: {{ counter.count }} | Double: {{ counter.doubleCount }}
      </div>
      <div class="button-group">
        <BaseButton 
          text="Increment" 
          testId="increment-btn"
          @click="counter.increment"
        />
        <BaseButton 
          text="Decrement" 
          testId="decrement-btn"
          @click="counter.decrement"
        />
        <BaseButton 
          text="Reset" 
          testId="reset-btn"
          @click="counter.reset"
        />
      </div>
    </section>

    <!-- Simple Form Section -->
    <section class="section" data-testid="user-form-section">
      <h3>Simple Form</h3>
      <form @submit.prevent="submitForm" data-testid="user-form">
        <div class="form-group">
          <BaseInput
            v-model="form.name"
            label="Name"
            placeholder="Enter your name"
            testId="name-input"
          />
        </div>
        
        <div class="form-group">
          <BaseInput
            v-model="form.message"
            label="Message"
            placeholder="Enter a message"
            testId="message-input"
          />
        </div>
        
        <div class="button-group">
          <BaseButton
            text="Submit"
            testId="submit-btn"
            @click="submitForm"
            :disabled="!isFormValid"
          />
          <BaseButton
            text="Clear"
            testId="clear-btn"
            @click="clearForm"
          />
        </div>
      </form>
    </section>

    <!-- Display Section -->
    <section class="section" data-testid="display-section" v-if="submittedData.name">
      <h3>Submitted Data</h3>
      <div class="submitted-data" data-testid="submitted-data">
        <p><strong>Name:</strong> {{ submittedData.name }}</p>
        <p><strong>Message:</strong> {{ submittedData.message }}</p>
      </div>
    </section>

    <!-- Success Message -->
    <div 
      v-if="showSuccessMessage" 
      class="success-message" 
      data-testid="success-message"
    >
      Form submitted successfully!
    </div>
  </div>
</template>

<script>
import { useCounterStore } from '@/stores/counter';
import BaseButton from '@/components/BaseButton.vue';
import BaseInput from '@/components/BaseInput.vue';

export default {
  name: 'FormDemo',
  components: {
    BaseButton,
    BaseInput
  },
  data() {
    return {
      form: {
        name: '',
        message: ''
      },
      submittedData: {
        name: '',
        message: ''
      },
      showSuccessMessage: false
    };
  },
  computed: {
    counter() {
      return useCounterStore();
    },
    isFormValid() {
      // Simple validation: both fields must have content
      return this.form.name.trim() && this.form.message.trim();
    }
  },
  methods: {
    submitForm() {
      if (this.isFormValid) {
        // Store the submitted data
        this.submittedData = {
          name: this.form.name,
          message: this.form.message
        };
        
        // Show success message briefly
        this.showSuccessMessage = true;
        setTimeout(() => {
          this.showSuccessMessage = false;
        }, 2000);
        
        // Clear form after submission
        this.clearForm();
      }
    },
    
    clearForm() {
      this.form = {
        name: '',
        message: ''
      };
    }
  }
};
</script>

<style scoped>
.section {
  margin-bottom: 2rem;
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.counter-display {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  padding: 1rem;
  background-color: white;
  border-radius: 4px;
  text-align: center;
}

.button-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.form-group {
  margin-bottom: 1rem;
}

.submitted-data {
  background-color: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.submitted-data p {
  margin: 0.5rem 0;
}

.success-message {
  position: fixed;
  top: 20px;
  right: 20px;
  background-color: #28a745;
  color: white;
  padding: 1rem;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  z-index: 1000;
}

h3 {
  margin-top: 0;
  color: #2c3e50;
}
</style>