Feature:  Login

    Scenario: Login Flow
         
         Given user is on login page
         When  user enters correct username and password
         And   user navigates to my Info 
         And   user clears all fields
         And   user updates the personal details
         Then  user saves the new data
         Then  user deletes record attachment
    
