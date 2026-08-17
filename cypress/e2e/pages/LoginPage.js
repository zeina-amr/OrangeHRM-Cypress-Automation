class LoginPage {

    elements = {
        username: () => cy.get('input[name="username"]'),
        password: () => cy.get('input[name="password"]'),
        loginBtn: () => cy.get('button[type="submit"]')
    }

    visit() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    enterUsername(username) {
        this.elements.username().type(username);
    }

    enterPassword(password) {
        this.elements.password().type(password);
    }

    clickLogin() {
        this.elements.loginBtn().click();
    }

    login(username, password) {
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }
}

export default LoginPage;