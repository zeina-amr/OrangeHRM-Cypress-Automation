import {Given, When, Then, Before} from '@badeball/cypress-cucumber-preprocessor';
import MyInfoPage from '../../e2e/Pages/myInfo';

const myInfoPage = new MyInfoPage();

let testData
Before(()=>{
    cy.fixture('myInfoData').then((data)=>{
        testData = data
    })
})


When('user navigates to My Info', ()=> {
    myInfoPage.clickMyInfo();
})


When('user updates the personal details', ()=> {
    myInfoPage.updatePersonalDetails(testData);
})


Then('user saves the new data', ()=> {
    myInfoPage.clickSave();
    myInfoPage.verifyNewPersonalDetails(testData);
});


When('user uploads an attachment', () => {
    myInfoPage.uploadAttachment();
});


Then('user verifies the attachment', () => {
    myInfoPage.verifyAttachment();
});


Then('user deletes record attachment', () => {
    myInfoPage.deleteAttachment();
});


Then('user verifies the attachment is removed', () => {
    myInfoPage.verifyAttachmentRemoved();
});