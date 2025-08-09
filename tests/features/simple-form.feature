Feature: Simple Form Interaction
  As a user
  I want to fill out and submit a simple form
  So that I can see how form testing works

  Background:
    Given I am on the form demo page

  Scenario: Successful form submission
    When I fill in "name-input" with "John Doe"
    And I fill in "message-input" with "Hello World"
    And I click the submit button
    Then I should see a success message
    And I should see "John Doe" in the submitted data
    And I should see "Hello World" in the submitted data
    And the form should be cleared

  Scenario: Form validation - empty fields
    Then the submit button should be disabled

  Scenario: Form validation - partial completion
    When I fill in "name-input" with "John"
    Then the submit button should be disabled
    When I fill in "message-input" with "Hello"
    Then the submit button should be enabled

  Scenario: Clearing the form
    When I fill in "name-input" with "Test User"
    And I fill in "message-input" with "Test Message"
    And I click the clear button
    Then the "name-input" field should be empty
    And the "message-input" field should be empty