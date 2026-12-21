import base from '@playwright/test'

export const test=base.test.extend({
    customtest: async({page},use)=>
    {
await page.goto('https://www.demoblaze.com')
await use(page)
    }
})
