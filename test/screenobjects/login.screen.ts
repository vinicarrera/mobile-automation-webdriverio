import { $ } from '@wdio/globals'

class LoginScreen {
    // Selectors
    get inputUsername() {
        return $('~Username input field');
    }

    get inputPassword() {
        return $('~Password input field');
    }

    get btnLogin() {
        return $('~Login button');
    }

    // Actions
    async login(username: string, password: string) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnLogin.click();
    }
}

export default new LoginScreen();
