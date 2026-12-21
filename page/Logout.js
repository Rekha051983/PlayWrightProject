export class Logout
{
    constructor(page)
    {
        this.page=page
        this.logOutbtn=this.page.locator('#logout2')
    }
    async  accessURL() 
    {
        await this.page.goto("https://www.demoblaze.com")
        return this
    }

    async logOutClick()
    {
          await this.logOutbtn.click()
          return this
    }
}