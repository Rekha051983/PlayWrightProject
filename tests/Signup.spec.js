import {test,expect} from '@playwright/test'
import { Signup } from '../page/Signup'
import {faker} from '@faker-js/faker'


test('SignUp',async({page})=>
{
    let objSignUp = new Signup(page)
    await objSignUp.accessURL()
    await objSignUp.signUpMenu()
    await page.pause()
    await expect(page.locator('#signInModalLabel')).toHaveText('Sign up')
    const username=faker.internet.username()
    const password=faker.internet.password(
        {
            length:10
        }
    )
    console.log(username)
    console.log(password)
    await page.pause()
    await objSignUp.enterUsername(username)
    await objSignUp.enterPassword(password)
    await page.pause()
    page.once('SUdialog',async dialog=>
    {
     await dialog.accept()
    })
    await objSignUp.signUpClick()
})

test('SignUp-Close',async({page})=>
{
     let objSignUp = new Signup(page)
    await objSignUp.accessURL()
    await objSignUp.signUpMenu()
    await page.pause()
    await expect(page.locator('#signInModalLabel')).toHaveText('Sign up')
    const username= 'user' + Date.now()
    const password= 'pass' + Date.now()
    
    console.log(username)
    console.log(password)
    await page.pause()
    await objSignUp.enterUsername(username)
    await objSignUp.enterPassword(password)
    await page.pause()

    await objSignUp.closeSignUp()
})
