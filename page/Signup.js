export class Signup
{
    constructor(page)
    {
        this.page=page
        this.signUpField=this.page.locator('#signin2')
        this.userName=this.page.locator('#sign-username')
        this.passWordfield=this.page.locator('#sign-password')
        this.signUpbtn=this.page.getByRole('button',{name:'Sign up'})
        this.closebtn=this.page.locator('//button[text()="Close"]').nth(1)
    }

    async  accessURL() 
    {
        await this.page.goto("https://www.demoblaze.com")
        return this
    }

    async signUpMenu()
    {
        await this.signUpField.click()
        return this
    }

    async enterUsername(username)
    {
        await this.userName .fill(username)
        return this
    }

    async enterPassword(password)
    {
         await this.passWordfield.fill(password)
         return this
    }

    async signUpClick()
    {
          await this.signUpbtn.click()
          return this
    }

    async closeSignUp()
    {
        await this.closebtn.click()
        return this
    }
}