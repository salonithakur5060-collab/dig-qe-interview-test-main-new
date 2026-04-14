Feature: The Internet Guinea Pig Website

  @BASIC_AUTH
  Scenario Outline: As a user, I can log into the secure area
    Given I use basic auth to login with <username> and <password>
    Then I should see a paragraph saying <message>

    Examples:
      | username | password | message                                                |
      | foo      | bar      | not authorized                                         |
      | admin    | admin    | Congratulations! You must have the proper credentials. |
