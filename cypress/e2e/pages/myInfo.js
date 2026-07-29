class MyInfoPage {

    clickMyInfo(){
        cy.contains('span', "My Info").click()
    }


    clearAllFields(){
        cy.get('input[name="firstName"]')
          .clear()

        cy.get('input[name="middleName"]')
          .clear()

        cy.get('input[name="lastName"]')
          .clear()

        cy.contains('label', 'Employee Id')
          .parents('.oxd-input-group')
          .find('input')
          .clear()

        cy.contains('label', 'Other Id')
          .parents('.oxd-input-group')
          .find('input')
          .clear()

        cy.contains('label', "Driver's License Number")
          .parents('.oxd-input-group')
          .find('input')
          .clear()

        cy.contains('label', 'Test_Field')
          .parents('.oxd-input-group')
          .find('input')
          .clear();
    }


    updateNames(data){

        cy.get('input[name="firstName"]')
          .type(data.firstName)

        cy.get('input[name="middleName"]')
          .type(data.middleName)

        cy.get('input[name="lastName"]')
          .type(data.lastName)
    }


    updateEmployeeDetails(data) {

        cy.contains('label', 'Employee Id')
          .parents('.oxd-input-group')
          .find('input')
          .type(data.employeeId)

        cy.contains('label', 'Other Id')
          .parents('.oxd-input-group')
          .find('input')
          .type(data.otherId)

        cy.contains('label', "Driver's License Number")
          .parents('.oxd-input-group')
          .find('input')
          .type(data.driverLicenseNumber)

        cy.contains('label', 'Test_Field')
          .parents('.oxd-input-group')
          .find('input')
          .type(data.testField)

    
    
          
    }

    selectDropdown(label, value){
        cy.contains('label', label)
          .parents('.oxd-input-group')
          .find('.oxd-select-text')
          .click();

        cy.get('.oxd-select-dropdown')
          .contains(value)
          .click();
    }

    selectGender(gender){
        cy.get('.oxd-radio-wrapper')
        .contains(gender)
          .click();
    }

    selectDate(index, date){
        cy.get('.oxd-date-input')
          .eq(index)
          .scrollIntoView()
          .click();

        cy.get('.oxd-calendar-selector-month')
          .click();

        cy.get('.oxd-calendar-dropdown')
          .contains(date.month)
          .click();


        cy.get('.oxd-calendar-selector-year')
          .click();

        cy.contains('.oxd-calendar-dropdown', date.year)
          .click();


        cy.contains('.oxd-calendar-date', date.day)
          .click();

    }

    updatePersonalDetails(data) {

    this.updateNames(data);
    this.updateEmployeeDetails(data);

    this.selectDate(0, data.licenseExpiryDate);
    this.selectDate(1, data.dateOfBirth);

    this.selectDropdown('Nationality', data.nationality);
    this.selectDropdown('Marital Status', data.maritalStatus);
    this.selectGender(data.gender);
    this.selectDropdown('Blood Type', data.bloodType);
    
}

clickSave() {

    cy.contains('button', 'Save')
      .first()
      .click();

    cy.get('.oxd-toast')
      .should('contain.text', 'Successfully');

    cy.contains('button', 'Save')
      .last()
      .click();

    cy.get('.oxd-toast')
      .should('contain.text', 'Successfully');
}

verifyNewPersonalDetails(data){
    cy.get('input[name="firstName"]')
      .should('have.value', data.firstName);

    cy.get('input[name="middleName"]')
      .should('have.value', data.middleName);

    cy.get('input[name="lastName"]')
      .should('have.value', data.lastName);

    cy.contains('label', 'Employee Id')
      .parents('.oxd-input-group')
      .find('input')
      .should('have.value', data.employeeId);

    cy.contains('label', 'Other Id')
      .parents('.oxd-input-group')
      .find('input')
      .should('have.value', data.otherId);

    cy.contains('label', "Driver's License Number")
      .parents('.oxd-input-group')
      .find('input')
      .should('have.value', data.driverLicenseNumber);

    cy.contains('label', 'Test_Field')
      .parents('.oxd-input-group')
      .find('input')
      .should('have.value', data.testField);

}

deleteAttachment(){

    cy.get('.oxd-table-card', { timeout: 15000 })
      .should('have.length.at.least', 1);


    cy.get('button.oxd-icon-button')
      .find('.bi-trash')
      .click();

    cy.contains('button', 'Yes, Delete')
      .click();

    cy.get('.oxd-toast')
      .should('contain.text', 'Successfully');

     cy.contains('test.png')
      .should('not.exist');

   }


}    

export default MyInfoPage;