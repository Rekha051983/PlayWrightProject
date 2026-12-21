import {expect} from '@playwright/test'
import { Login } from '../page/Login'
import { Purchase } from '../page/Purchase'
import validdata from '../utils/validlogin.json' with {type:'json'}
import {test} from '../utils/fixtures.js'

test('Purchase Laptop',{tag:'@LapAndMonitors'},async({customtest})=>
{
 
    let objLogin=new Login(customtest)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await customtest.pause()
    await objLogin.enterUserNamefield(validdata.username)
    await objLogin.enterPwdField(validdata.password)
    await customtest.pause()
    const objPurchase= await objLogin.loginClick()
   await  objPurchase.clearCart()
   await objPurchase.categoryLaptopClick()

    customtest.once('Cart dialog',async dialog=>
    {
        console.log(dialog.message())
        await expect(dialog.message).toBe("Product added.")
        await dialog.accept()
        
    }
    )
   await objPurchase.addToCartbtnClick()
})

test('Purchase Monitors',{tag:'@LapAndMonitors'},async({page})=>
{
 
    let objLogin=new Login(page)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await page.pause()
    await objLogin.enterUserNamefield(validdata.username)
    await objLogin.enterPwdField(validdata.password)
    await page.pause()
    const objPurchase= await objLogin.loginClick()
    await  objPurchase.clearCart()
     await page.pause()
    await objPurchase.categoryMonitorsClick()

    page.once('Cart dialog',async dialog=>
    {
        console.log(dialog.message())
        await expect(dialog.message).toBe("Product added.")
        await dialog.accept()
        
    }
    )
    await objPurchase.addToCartbtnClick()
    await page.pause()
    await objPurchase.cartMenuClick()
    await objPurchase.placeOrderClick()
   await objPurchase.enterDetails("Rekha","Canada","Oakville","RRN-5454","May","2027")
    await page.pause()
   await objPurchase.purchaseClick()
})

test('Purchase Phones',async({page})=>
{
 
    let objLogin=new Login(page)
    await objLogin.accessURL()
    await objLogin.loginMenu()
    await page.pause()
    await objLogin.enterUserNamefield(validdata.username)
    await objLogin.enterPwdField(validdata.password)
    await page.pause()
    const objPurchase= await objLogin.loginClick()
    await  objPurchase.clearCart()
        await page.pause()

    await objPurchase.categoryPhoneClick()
        await page.pause()


    page.once('Cart dialog',async dialog=>
    {
        console.log(dialog.message())
        await expect(dialog.message).toBe("Product added.")
        await dialog.accept()
        
    }
    )
   await objPurchase.addToCartbtnClick()
   await page.pause()
   await objPurchase.cartMenuClick()
   await page.pause()
   await objPurchase.placeOrderClick()
   await objPurchase.enterDetails("Rekha","Canada","Oakville","RRN-5454","May","2027")
   await page.pause()
   await objPurchase.purchaseClick()
})