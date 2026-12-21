import { Purchase } from "./Purchase"


export class Login
{
    constructor(page)
    {
        this.page=page
        this.logInMenu=this.page.locator('#login2')
        this.userNamefield=this.page.locator('#loginusername')
        this.passWordField= this.page.locator('#loginpassword')
        this.loginBtn=this.page.getByRole("button",{name:'Log in'})
    }

    
    async  accessURL() 
    {
        await this.page.goto("https://www.demoblaze.com")
        return this
    }

    async loginMenu()
    {
        await this.logInMenu .click()
        return this
    }
    async enterUserNamefield(username)
    {
        await this.userNamefield.fill(username)
        return this
    }

    async enterPwdField(password)
    {
         await this.passWordField.fill(password)
         return this
    }

    async loginClick()
    {
        await this.loginBtn.click()
        return new Purchase(this.page)
    }
}