// Service layer for My Info Page
import Func from '../func/functions.js';
import fs from 'fs';

class MyInfoPageService {
    constructor(myInfoPage) {
        this.myInfoPage = myInfoPage;
    }

    async setGender() {    
        await this.myInfoPage.getGender();
        let radio;
        console.log(await this.myInfoPage.radios.count());
        for (let i = 0; i < await this.myInfoPage.radios.count(); i++) {
            radio = await this.myInfoPage.radios.nth(i);
            if (!(await radio.isChecked())) {
                await radio.click();
                break;
            }
        }
    }

    async checkDownloadFile() {
        await this.myInfoPage.getfileNameArrayCount();
        const count = await this.myInfoPage.count;
        const row = Func.random(count-1) + 1;
        this.myInfoPage.isExist = false;
        if (row <= count) {
            await this.myInfoPage.getDownloadPath(row);
            const downloadPath = await this.myInfoPage.downloadPath;
            await this.myInfoPage.clickDownloadButton(row);
            // Verify if the file exists
            if (fs.existsSync(downloadPath)) {
                console.log(`✅ File downloaded successfully: ${downloadPath}`);
                this.myInfoPage.isExist = true;
            } else {
                console.error(`❌ File not found: ${downloadPath}`);
            }
        } else {
            console.log(`Row index ${row} is out of bounds. Total rows: ${count}`);
        }
    }

    async checkDeleteFile() {
        await this.myInfoPage.beforeDeleteCount();
        if (this.myInfoPage.beforeCount > 0) {
            const row = Func.random(this.myInfoPage.beforeCount - 1);
            await this.myInfoPage.clickDeleteButton(row);
        }
    }


}

module.exports = { MyInfoPageService };