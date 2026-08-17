Feature:  Login

   Scenario: Login Flow
   
     Given user is on login page
     When  user enters correct username and password
     Then  user navigates to My Info
     And   user updates the personal details
     Then  user saves the new data
     When  user uploads an attachment
     Then  user verifies the attachment
     Then  user deletes record attachment
     And   user verifies the attachment is removed
    
