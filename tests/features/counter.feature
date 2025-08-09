Feature: Counter Functionality
  As a user
  I want to interact with a counter
  So that I can see how BDD testing works

  Background:
    Given I am on the form demo page

  Scenario: Initial counter state
    Then the counter should display "Count: 0"
    And the counter should display "Double: 0"

  Scenario: Incrementing the counter
    When I click the increment button
    Then the counter should display "Count: 1"
    And the counter should display "Double: 2"

  Scenario: Multiple increments
    When I click the increment button 3 times
    Then the counter should display "Count: 3"
    And the counter should display "Double: 6"

  Scenario: Decrementing the counter
    Given the counter is at 5
    When I click the decrement button
    Then the counter should display "Count: 4"
    And the counter should display "Double: 8"

  Scenario: Resetting the counter
    Given the counter is at 7
    When I click the reset button
    Then the counter should display "Count: 0"
    And the counter should display "Double: 0"