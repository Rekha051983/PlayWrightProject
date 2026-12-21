import {test,expect} from '@playwright/test'
import { Login } from '../page/Login'
import validdata from '../utils/validlogin.json' with {type:'json'}
import invaliddata from '../utils/invalidlogin.json' with {type:'json'}


test('Validlogin',{tag:'@LoginLogout'},async({page})=>
{
    let objLogin=new Login(page)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await page.pause()
    await objLogin.enterUserNamefield(validdata.username)
    await objLogin.enterPwdField(validdata.password)
    await page.pause()
    await objLogin.loginClick()
    await expect(page.locator('#nameofuser')).toHaveText('Welcome RekhaRN')
})

test('Invalid username and Valid Password ',async({page})=>
{
    let objLogin=new Login(page)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await page.pause()
    await objLogin.enterUserNamefield(invaliddata[0].username)
    await objLogin.enterPwdField(invaliddata[0].password)
    await page.pause()

     page.once('WPdialog',async dialog=>
        {
            await page.expect(dialog.message).toHaveText('Wrong password.')   
            await dialog.accept()

        })
    await objLogin.loginClick()

})

test('valid username and invalid Password ',async({page})=>
{
    let objLogin=new Login(page)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await page.pause()
    await objLogin.enterUserNamefield(invaliddata[1].username)
    await objLogin.enterPwdField(invaliddata[1].password)
    await page.pause()
    page.once('WPdialog',async dialog=>
        {
            await page.expect(dialog.message).toHaveText('Wrong password.')   
            await dialog.accept()

        })   
    await objLogin.loginClick()

})

test('invalid username and invalid Password ',async({page})=>
{
    let objLogin=new Login(page)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await page.pause()
    await objLogin.enterUserNamefield(invaliddata[2].username)
    await objLogin.enterPwdField(invaliddata[2].password)
    await page.pause()
    page.once('WPdialog',async dialog=>
        {
            await page.expect(dialog.message).toHaveText('Wrong password.')   
            await dialog.accept()

        })
    await objLogin.loginClick()

})
