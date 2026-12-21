import {test,expect} from '@playwright/test'
import validdata from '../utils/validlogin.json' with {type:'json'}
import { Logout } from '../page/Logout'
import { Login } from '../page/Login'

test('Logout',{tag:'@LoginLogout'},async({page})=>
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

    let objLogout = new Logout(page)
    await objLogout.logOutClick()
    await expect(page.locator('#login2')).toHaveText('Log in')
    await page.pause()
})