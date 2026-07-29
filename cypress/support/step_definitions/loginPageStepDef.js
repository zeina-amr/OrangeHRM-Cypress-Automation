import {Given, When, Then, Before} from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../e2e/pages/LoginPage';

let testData
Before(()=>{
    cy.fixture('myInfoData').then((data)=>{
        testData = data
    })
})

const loginPage = new LoginPage();

Given('user is on login page', ()=> {
    loginPage.visit()
});


When('user enters correct username and password', ()=> {
    
    loginPage.login(testData.username, testData.password);

});
