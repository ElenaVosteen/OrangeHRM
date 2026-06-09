import MyUser from '../utils/passwordGenerator.js';
import Func from '../func/functions.js';
import Img from '../images/images.json' with { type: 'json' };
import path from 'path';

exports.MyInfoPage = class MyInfoPage {
    constructor(page) {
        this.isMyInfoLocator = '//h6[text()="PIM"]';
        this.emploeeNameLocator = '//span[@class="oxd-userdropdown-tab"]//p';
        this.firstNameLocator = '//input[@placeholder="First Name"]';
        this.middleNameLocator = '//input[@placeholder="Middle Name"]';
        this.lastNameLocator = '//input[@placeholder="Last Name"]';
        this.nationalityLocator = '(//div[@class="oxd-select-text-input"])[1]';
        this.marriageLocator = '(//div[@class="oxd-select-text-input"])[2]';
        this.genderLocator = '(//span[@class="oxd-radio-input oxd-radio-input--active --label-right oxd-radio-input"])';
        this.bloodTypeLocator = '(//div[@class="oxd-select-text-input"])[3]';
        this.fieldLocator = 'input.oxd-input.oxd-input--active';
        this.tableAttachedLocator = '//div[@class="oxd-table-row oxd-table-row--with-border"]';
        this.tableRowLocator = '//div[@class="oxd-table-card"]';
        this.tableCellLocator = '//div[@class="oxd-table-cell oxd-padding-cell"]';
        this.joinedDateLocator = '(//input[@class="oxd-input oxd-input--active"])[2]';
        this.employmentFieldsLocator = '//input[@class="oxd-input oxd-input--active"]';
        this.jobLocator = 'a.orangehrm-tabs-item.--active';
        this.switchLocator = 'span.oxd-switch-input.oxd-switch-input--active.--label-right';
        this.inputFileJobLocator = '//input[@type="file"]';

        this.saveButton1Locator = '(//button[@type="submit"])[1]';
        this.saveButton2Locator = '(//button[@type="submit"])[2]';
        this.saveButton3Locator = '(//button[@type="submit"])[3]';

        this.page = page;
        this.emploeeName;
        this.emplName;
        this.firstNameField;
        this.firstName;
        this.emploeeId;
        this.otherId;
        this.driverLic;
        this.licExpire;
        this.ssnNumber;
        this.nationality;
        this.marriage;
        this.birthData;
        this.radios;
        this.bloodType;
        this.testField;
        this.count;
        this.newCount;
        this.fileName;
        this.downloadPath;
        this.fileNameArray;
        this.isExist;
        this.fieldText;
        this.randFile;
        this.rowElement;
        this.fileSize;
    }

    async gotoMyInfo() {
        // navigate to My Info Page
        const userID = process.env.ID_USER;
        const myInfo_URL  = `${process.env.MY_INFO}/${userID}`;
        await this.page.goto(myInfo_URL);
        await this.page.waitForSelector(this.isMyInfoLocator);
    }
    
    async getEmploeeName() {
        await this.page.waitForSelector(this.emploeeNameLocator);
        const emploeeName = await this.page.locator(this.emploeeNameLocator);
        this.emploeeName = emploeeName.textContent();
    }

    async getFirstName() {
        await this.page.waitForSelector(this.firstNameLocator );
        const firstNameField = await this.page.locator(this.firstNameLocator );
        this.firstName = await firstNameField.inputValue();
     }

    async checkEmploeeName() {
        await this.getEmploeeName();
        await this.getFirstName();
    }

    async setFirstName() {
        await this.page.waitForSelector(this.firstNameLocator);
        const firstNameField = await this.page.locator(this.firstNameLocator);
        this.firstName = MyUser.firstName();
        await firstNameField.fill(this.firstName);
    }

    async setMiddleName() {
        await this.page.waitForSelector(this.middleNameLocator);
        const field = await this.page.locator(this.middleNameLocator);
        this.middleName = MyUser.middleName();
        await field.fill(this.middleName);
    }

    async setLastName() {
        await this.page.waitForSelector(this.lastNameLocator);
        const field = await this.page.locator(this.lastNameLocator);
        this.lastName = MyUser.lastName();
        await field.fill(this.lastName);
    }

    async setEmploeeId() {
        await this.page.waitForSelector(this.fieldLocator);
        const field = await this.page.locator(this.fieldLocator).nth(2);
        this.emploeeId = MyUser.firstName();
        await field.fill(this.emploeeId);
    }

    async setOtherId() {
        await this.page.waitForSelector(this.fieldLocator);
        const field = await this.page.locator(this.fieldLocator).nth(3);
        this.otherId = MyUser.firstName();
        await field.fill(this.otherId);
    }

    async setDriverLic() {
        await this.page.waitForSelector(this.fieldLocator);
        const field = await this.page.locator(this.fieldLocator).nth(4);
        this.driverLic = MyUser.driverLic();
        await field.fill(this.driverLic);
    }

    async setLicExpire() {
        const field = await this.page.getByPlaceholder('yyyy-dd-mm').first();
        this.licExpire = Func.formatLocal(MyUser.expireData());
        await field.fill(this.licExpire);
    }

    async setSSN() {
        await this.page.waitForSelector(this.fieldLocator);
        const field = await this.page.locator(this.fieldLocator).nth(5);
        this.ssnNumber = MyUser.ssnNumber();
        await field.fill(this.ssnNumber);
    }

    async setNationality() {
        await this.page.waitForSelector(this.nationalityLocator);
        const field = await this.page.locator(this.nationalityLocator);
        await field.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
        this.nationality = await field.textContent();
    }

    async setMarriageStatus() {
        await this.page.waitForSelector(this.marriageLocator);
        const field = await this.page.locator(this.marriageLocator);
        await field.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
        this.marriage = await field.textContent();
    }

    async setDateBirth() {
        const field = await this.page.getByPlaceholder('yyyy-dd-mm').nth(1);
        this.birthData = Func.formatLocal(MyUser.birthData());
        await field.fill(this.birthData);
    }

    async getGender() {
        this.radios = await this.page.locator(this.genderLocator);
    }

    async saveButton(save) { 
        const saveButton = await this.page.locator(save);           //press "Save" button
        await saveButton.click();
    }

    async setBloodType() {
        const field = await this.page.locator(this.bloodTypeLocator);
        await field.click();
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');    
        await this.page.keyboard.press('Enter');
        this.bloodType = await field.textContent();
    }

    async getBloodType() {
        const field = await this.page.locator(this.bloodTypeLocator);
        this.bloodType = await field.textContent();
    }

    async setTestField() {
        const field = await this.page.locator(this.fieldLocator).nth(9);
        this.testField = MyUser.ssnNumber();
        await field.fill(this.testField);
    }

    async getTestField() {
        const field = await this.page.locator(this.fieldLocator).nth(9);
        this.testField = await field.inputValue();
    }

    async countAttachFiles(option) {
        await this.page.waitForSelector('div.oxd-table');
        this.rows = this.page.locator('div.oxd-table-card');
        await this.page.waitForLoadState('networkidle');
        const count = await this.rows.count();
        switch (option) {
            case 1:
                this.count = count;
                break;
            case 2:
                this.newCount = count;
                break;
        } 
    }

    async checkSizeBefoUpload() {
        this.fileSize = await this.page.evaluate(() => {
            return document.querySelector('input[type="file"]').files[0].size;
        })
        console.log(`Uploaded file size is - ${this.fileSize}`);
    }

    async addAttachment() {
        const addButton = this.page.getByRole('button', { name: 'Add' });
        await addButton.click();
        this.randFile = Func.random(4);
        const fileNameRand = Img.images.find(u => u.id === this.randFile + 1).path;
        const attachedFile = path.join(__dirname, '..', fileNameRand);
        await this.page.waitForLoadState('networkidle');
        await this.page.locator('.oxd-file-input').setInputFiles(attachedFile);
    }

    async tableAttachedCount() {
        const tableBody = await this.page.locator(this.tableRowLocator);
        await tableBody.first().waitFor();
        this.count = await tableBody.count();
    }

    async getfileNameArrayCount() {
        this.fileNameArray = await this.page.locator(`${this.tableCellLocator}[2]/div`);
        await this.fileNameArray.first().waitFor();
        this.count = await this.fileNameArray.count();
    }

    async getDownloadPath(row) {
        this.fileName = await this.fileNameArray.nth(row-1).textContent();
        this.downloadPath =  path.join(__dirname, '..', 'downloads/', this.fileName);
        console.log(this.downloadPath);
    }

    async clickDownloadButton(row) {
        const downloadFile = await this.page.locator(`${this.tableCellLocator}[8]//button[3]`);
        await downloadFile.nth(row-1).click();        // click download button
        const downloadPromise = await this.page.waitForEvent('download');
        const download = await downloadPromise;
        await download.saveAs(this.downloadPath);
    }

    async clickDeleteButton(row) {
        const deleteRow = await this.page.locator(`${this.tableCellLocator}[8]//button[2]`);
        await deleteRow.nth(row-1).click();        // click delete button
        await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    }


    async beforeDeleteCount() {
        await this.page.waitForSelector('div.oxd-table');
        this.rows = this.page.locator('div.oxd-table-card');
        this.beforeCount = await this.rows.count();
        console.log(`Before count: ${this.beforeCount}`);
    }

    // My Info -> Job

    async gotoJob() {
            // navigate to My Info Page Job
        const userID = process.env.ID_USER;    
        const myInfo_URL  = `${process.env.MYINFO_JOB}/${userID}`;
        await this.page.getByRole('link', { name: 'Job' }).click();
        await this.page.waitForURL(myInfo_URL);
        await this.page.waitForSelector(this.joinedDateLocator);
    }

    async getFieldData(i) {
        this.fieldText = await this.page.locator(`(${await this.employmentFieldsLocator})[${i}]`); 
    }

    async getFieldText(i) {
        this.fieldText = await this.page.locator('//div[@class="oxd-select-text-input"]').locator('xpath=parent::div').nth(i);
    }

    async switchEmployer() {
        const switchEmpl = this.page.locator(this.switchLocator);
        switchEmpl.click();
        await this.page.waitForSelector(`(${this.employmentFieldsLocator})[${3}]`); 
    }

    async getFieldFileInput() {
        this.fieldText = await this.page.locator('//div[text()="Browse"]'); //page.locator(await this.inputFileJobLocator);
    }

}
