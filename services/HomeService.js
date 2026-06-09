// Service layer for Home Page

class HomePageService {
    constructor(homePage) {
        this.homePage = homePage;
    }

    async verifyBuzzLatestPostsHaveText() {
        await this.homePage.countLatestPosts();
        await this.isEmptyBuzzLatest();
    }
   
    async isEmptyBuzzLatest() {
        this.homePage.isEmptyText = false;
        for (const post of this.homePage.allLatestPosts) {
            const text = await post.textContent();
            if (!text || text.trim().length === 0) {
                this.homePage.isEmptyText = true;
                break;
            }
        }
    }

    async verifyLeftSearchEmpty() {
        for(let i = 0; i < this.homePage.arrSearch.length; i++) {
            await this.homePage.fillLeftSearch(this.homePage.arrSearch[i]);
            await this.homePage.verifyLeftMenuCount();
            if(this.homePage.allLeftMenu > 0) {
                this.homePage.isEmptyText = false;
            }
        }
    }

    async ifLeftSearchInclLetter() { 
        await this.homePage.findLeftSearch();
        await this.homePage.fillSearch.fill(this.homePage.char);
        await this.homePage.findLeftMenu();
        await this.homePage.verifyLeftMenuCount();
        console.log(this.homePage.count);
        if(await this.homePage.count > 0) {
            for (let item of this.homePage.allLeftMenu) {
                let text = await item.textContent();
                if (!text.toUpperCase().includes(await this.homePage.char.toUpperCase())) {
                    this.homePage.isEmptyText = true;
                    console.log(await item.textContent());
                    break;
                }
            }
        }
    }

    async verifyEnterItem() {
        await this.homePage.findLeftMenu();
        for (let item of  this.homePage.allLeftMenu) {
            let text = await item.textContent();
            await this.homePage.findLeftSearch();
            await this.homePage.fillSearch.fill(text);
            await this.homePage.findLeftMenu();
            for(let item of this.homePage.allLeftMenu) {
                if(await item.textContent() != text) {
                    console.log(text + "   " + text);
                    this.isEmptyText = false;
                    break;
                }
            }
        }
    }
}

module.exports = { HomePageService };