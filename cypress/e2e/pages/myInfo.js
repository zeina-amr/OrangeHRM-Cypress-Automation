class MyInfoPage {

elements = {
    myInfoTab: () => cy.contains('span', 'My Info'),

    firstName: () => cy.get('input[name="firstName"]'),
    middleName: () => cy.get('input[name="middleName"]'),
    lastName: () => cy.get('input[name="lastName"]'),

    employeeId: () =>
        cy.contains('label', 'Employee Id')
            .parents('.oxd-input-group')
            .find('input'),

    otherId: () =>
        cy.contains('label', 'Other Id')
            .parents('.oxd-input-group')
            .find('input'),

    driverLicenseNumber: () =>
        cy.contains('label', "Driver's License Number")
            .parents('.oxd-input-group')
            .find('input'),

    testField: () =>
        cy.contains('label', 'Test_Field')
            .parents('.oxd-input-group')
            .find('input'),

    genderOptions: () => cy.get('.oxd-radio-wrapper'),
    dateInputs: () => cy.get('.oxd-date-input'),
    monthSelector: () => cy.get('.oxd-calendar-selector-month'),
    yearSelector: () => cy.get('.oxd-calendar-selector-year'),
    calendarDropdown: () => cy.get('.oxd-calendar-dropdown'),
    calendarDays: () => cy.get('.oxd-calendar-date'),
    dropdownOptions: () => cy.get('.oxd-select-dropdown'),
    saveButtons: () => cy.contains('button', 'Save'),
    toast: () => cy.get('.oxd-toast'),

   addAttachmentButton: () => cy.contains('button', 'Add'),
   attachmentFile: () => cy.get('input.oxd-file-input'),
   attachmentForm: () => cy.get('.orangehrm-attachment').find('form'),
   attachmentSaveButton: () => cy.get('.orangehrm-attachment').find('form').find('button[type="submit"]'),
   attachmentRow: () => cy.contains('.oxd-table-row', 'uploadAttachment.txt'),
   attachmentDeleteButton: () => cy.contains('.oxd-table-row', 'uploadAttachment.txt').find('.bi-trash'),
   confirmDelete: () => cy.contains('button', 'Yes, Delete')
}



 clickMyInfo(){
         this.elements.myInfoTab().click()
    }
  

updateAllFields(data){
        this.elements.firstName().clear().type(data.firstName);
        this.elements.middleName().clear().type(data.middleName);
        this.elements.lastName().clear().type(data.lastName);

        this.elements.employeeId().clear().type(data.employeeId);
        this.elements.otherId().clear().type(data.otherId);

        this.elements.driverLicenseNumber().clear().type(data.driverLicenseNumber);
        this.elements.testField().clear().type(data.testField);
    }



selectDropdown(label, value){

    cy.contains('label', label)
        .parents('.oxd-input-group')
        .find('.oxd-select-text')
        .click();

    this.elements.dropdownOptions()
        .contains(value)
        .click();
}


selectGender(gender){
        this.elements.genderOptions()
            .contains(gender)
            .click();
        }
    

selectDate(index, date){
        this.elements.dateInputs()
          .eq(index)
          .scrollIntoView()
          .click();

        this.elements.monthSelector()
            .click();
  
        this.elements.calendarDropdown()
            .contains(date.month)
            .click();

        this.elements.yearSelector()
            .click();

        this.elements.calendarDropdown()
            .contains(date.year)
            .click();

        this.elements.calendarDays()
            .contains(date.day)
            .click();
}
        
    
updatePersonalDetails(data) {
    this.updateAllFields(data);

    this.selectDate(0, data.licenseExpiryDate);
    this.selectDate(1, data.dateOfBirth);

    this.selectDropdown('Nationality', data.nationality);
    this.selectDropdown('Marital Status', data.maritalStatus);
    this.selectGender(data.gender);
    this.selectDropdown('Blood Type', data.bloodType);
    
}

clickSave() {
    this.elements.saveButtons()
        .first()
        .click();

    this.elements.toast()
        .should('contain.text', 'Successfully');

    this.elements.saveButtons()
        .last()
        .click();

    this.elements.toast()
        .should('contain.text', 'Successfully');
}

verifyNewPersonalDetails(data){
    this.elements.firstName()
        .should('have.value', data.firstName);

    this.elements.middleName()
       .should('have.value', data.middleName);

    this.elements.lastName()
        .should('have.value', data.lastName);

    this.elements.employeeId()
        .should('have.value', data.employeeId);

    this.elements.otherId()
        .should('have.value', data.otherId);

    this.elements.driverLicenseNumber()
        .should('have.value', data.driverLicenseNumber);

    this.elements.testField()
       .should('have.value', data.testField);

}


uploadAttachment() {
    this.elements.addAttachmentButton()
        .click();

    this.elements.attachmentFile()
        .selectFile('cypress/fixtures/uploadAttachment.txt', { force: true });

    this.elements.attachmentSaveButton()
        .click();

    this.elements.toast()
        .should('contain.text', 'Successfully');
}


verifyAttachment() {
    this.elements.attachmentRow()
        .should('be.visible');
}

deleteAttachment(){
     this.elements.attachmentRow()
         .should('be.visible');

    this.elements.attachmentDeleteButton() 
        .click();
      
    this.elements.confirmDelete()
        .click();

    this.elements.toast()
        .should('contain.text', 'Successfully');
}


verifyAttachmentRemoved() {
    cy.reload();
    cy.contains('.oxd-table-row', 'uploadAttachment.txt')
      .should('not.exist');
}


}    

export default MyInfoPage;