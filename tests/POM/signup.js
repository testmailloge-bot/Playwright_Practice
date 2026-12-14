class Signup {

    constructor(page) {
        this.page = page;
        this.signupLink = page.locator('#signin2')
        this.username = page.locator('#sign-username')
        this.password = page.locator('#sign-password')
        this.signupButton = page.locator('button[onclick="register()"]')
        
    }

    async goto() {
        await this.page.goto('https://www.demoblaze.com/index.html')
    }

    async signup(username, password) {
        await this.signupLink.click()
        await this.username.fill(username)
        await this.password.fill(password)
       
    }   

    async clickSignUpButton(){
       await this.signupButton.click();
    }
}
export { Signup };