Feature: User Login

  @smoke
  Scenario: Successful login with valid credentials
    Given I open the login page
    When I enter valid username and password
    Then I should see a success message

  @regression
  Scenario: Failed login with invalid credentials
    Given I open the login page
    When I enter invalid username and password
    Then I should see an error message