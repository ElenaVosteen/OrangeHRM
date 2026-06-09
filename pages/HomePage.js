const { Console } = require("console");

exports.HomePage = class HomePage {
    constructor(page){
        this.quickLanchLocator = 'button.oxd-icon-button.orangehrm-quick-launch-icon';
        this.buzzLatestPostLocator = '//div[@class="oxd-grid-item oxd-grid-item--gutters orangehrm-buzz-widget-card"]';
        this.leftAllMenuLocator = '(//ul[@class="oxd-main-menu"])';
        this.leftMenuLocator = '(//ul[@class="oxd-main-menu"])/li';
        this.leftSearchLocator = 'input[placeholder="Search"]';
        this.chevronLeft = '//i[@class = "oxd-icon bi-chevron-left"]';
        this.chevronRight = '//i[@class = "oxd-icon bi-chevron-right"]';
        this.buttonHelp = '//button[@title= "Help"]';

        this.page = page;
        this.allQuickLanch;
        this.allLatestPosts;
        this.isEmptyText = true;
        this.char;
        this.allLeftMenu;
        this.newLeftSearch;
        this.arrSearch = ['adsffdg','ffff','123456','qwerty','AAAAAA'];
        this.newTab;
        this.allLatestPosts;
        this.count;
    }
    
    async verifyQuickLaunchCount() {
        await this.page.waitForSelector(this.quickLanchLocator);
        const allQuicklnch = await this.page.locator(this.quickLanchLocator);
        this.allQuickLanch = await allQuicklnch.count();
    }

    async verifyBuzzLatestPostsCount() {
        await this.page.waitForSelector(this.buzzLatestPostLocator);
        this.allLatestPosts = await this.page.locator(this.buzzLatestPostLocator).count();
    }

    async countLatestPosts() {
        await this.page.waitForSelector(this.buzzLatestPostLocator);
        this.allLatestPosts = await this.page.$$(this.buzzLatestPostLocator);
    }

    async verifyLeftMenuCount() {
        const isVisible = await this.page.locator(this.leftAllMenuLocator).isVisible();
        const menu = this.page.locator(this.leftAllMenuLocator);
        this.count = await this.page.locator(this.leftMenuLocator).count();
    }

    async findLeftMenu() {
        this.allLeftMenu = await this.page.$$(this.leftAllMenuLocator);
    }

    async findLeftSearch() {
        await this.page.waitForSelector(this.leftSearchLocator);
        this.fillSearch = await this.page.locator(this.leftSearchLocator);        
    }
    
    async fillLeftSearch(value) {
        await this.page.waitForSelector(this.leftSearchLocator);
        this.newLeftSearch = await this.page.locator(this.leftSearchLocator);
        await this.newLeftSearch.fill(value);
    }

    async verifyButtonChevronLeft() {
        const buttonLeftRight = await this.page.locator(this.chevronLeft);
        await buttonLeftRight.click();
        await this.page.waitForTimeout(200);
        this.fillSearch = await this.page.locator(this.leftSearchLocator);
    }

    async verifyButtonChevronRight() {
        const buttonLeftRight = await this.page.locator(this.chevronRight);
        await buttonLeftRight.click();
        await this.findLeftSearch();
    }

    async verifyHelpLink() {
        const buttonLeftRight = await this.page.locator(this.buttonHelp);
        await buttonLeftRight.click();
        const pagePromise = this.page.waitForEvent('popup');
        this.newTab = await pagePromise;
        await this.newTab.waitForLoadState();
    }


}

