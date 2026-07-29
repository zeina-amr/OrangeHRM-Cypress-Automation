import {Given, When, Then, Before} from '@badeball/cypress-cucumber-preprocessor';
import MyInfoPage from '../../e2e/Pages/myInfo';

const myInfoPage = new MyInfoPage();

let testData
Before(()=>{
    cy.fixture('myInfoData').then((data)=>{
        testData = data
    })
})

Then('user navigates to my Info', ()=> {
    myInfoPage.clickMyInfo();
})


Then('user clears all fields', ()=> {
    myInfoPage.clearAllFields();
})

Then('user updates the personal details', ()=> {
    myInfoPage.updatePersonalDetails(testData);
})

Then('user saves the new data', ()=> {
    myInfoPage.clickSave();
    myInfoPage.verifyNewPersonalDetails(testData);
});

Then('user deletes record attachment', ()=> {
   myInfoPage.deleteAttachment();
})