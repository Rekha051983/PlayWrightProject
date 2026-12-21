export class Purchase
{
    constructor(page)
    {
        this.page=page
        this.lapCategory=this.page.getByText('Laptops')
        this.lapItem=this.page.getByRole('link',{name:'Sony vaio i7'})
        this.addToCartbtn=this.page.getByRole('link',{name:'Add to cart'})
        this.monitorCategory=this.page.getByText('Monitors')
        this.monitorItem=this.page.getByRole('link',{name:'Apple monitor 24'})
        this.phoneCategory=this.page.getByText('Phones')
        this.phoneItem=this.page.getByRole('link',{name:'Samsung galaxy s7'})
        this.cartMenu=this.page.locator('#cartur')
        this.placeOrderbtn=this.page.getByRole('button',{name:'Place Order'})
        this.detailsName=this.page.locator('#name')
        this.detailsCountry= this.page.locator('#country')
        this.detailsCity=this.page.locator('#city')
        this.detailsCard=this.page.locator('#card')
        this.detailsMonth=this.page.locator('#month')
        this.detailsYear=this.page.locator('#year')
        this.purchaseBtn=this.page.getByRole('button',{name:'Purchase'})

    }

     async  accessURL() 
    {
        await this.page.goto("https://www.demoblaze.com")
        return this
    }
    
    // Clear Existing Product from Cart
    // Clear Existing Products from Cart
    async clearCart()
    {
        await this.cartMenuClick();

        const deletebutton = this.page.locator('//a[text()="Delete"]');

        while (await deletebutton.count() > 0)
        {
            await deletebutton.first().click();
            await deletebutton.first().waitFor({ state: 'detached' });
        }

        // Go back to Product Store
        await this.page.getByText('PRODUCT STORE').click();

        return this;
    }

    async categoryLaptopClick()
    {
          await this.lapCategory.click()
          await this.lapItem.click()
          return this
    }

    async categoryMonitorsClick()
    {
          await this.monitorCategory.click()
          await this.monitorItem.click()
          return this
    }
    async categoryPhoneClick()
    {
          await this.phoneCategory.click()
          await  this.phoneItem.click()
    }

    async addToCartbtnClick()
    {
         await  this.addToCartbtn.click()
         return this
    }

    async cartMenuClick()
    {
        await this.cartMenu.click()
        return this
    }

    async placeOrderClick()
    {
         await this.placeOrderbtn.click()
         return this
    }

    async enterDetails(name,country,city,card,month,year)
    {
        await  this.detailsName.fill(name)
        await this.detailsCountry.fill(country)
        await this.detailsCity.fill(city)
        await  this.detailsCard.fill(card)
        await  this.detailsMonth.fill(month)
        await  this.detailsYear.fill(year)
        return this
    }

    async purchaseClick()
    {
         await  this.purchaseBtn.click()
         return this
    }
  }