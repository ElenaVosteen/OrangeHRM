import MyText from '../utils/textGenerator.js';
import MyUser from '../utils/passwordGenerator.js';
import Func from '../func/functions.js';
import { expect } from '@playwright/test';

exports.PerformPage = class PerformancePage {
    constructor(page) {
        this.isPerformanceLocator = '//h6[text()="Performance"]';
        this.tableDateLocator = '//div[@class = "oxd-table-cell oxd-padding-cell"][2]';
        this.myTrackersLocator = '//h6[text()="My Performance Trackers"]';
        this.emploeeTrackersLocator = '//h5[text()="Employee Performance Trackers"]';
        this.trackerLogsLocator = '//h5[text()="Tracker Logs"]';
        this.addTrackerLogLocator = '//p[text() = "Add Tracker Log"]';
        this.inputLogLocator = '(//input[@class = "oxd-input oxd-input--active"])[2]';
        this.viewButtonLocator = '//button[@name="view"]';
        this.performerTrackersLocator = '//h5[text() = "Performance Trackers"]';
        this.performanceKPIsLocator = '//h5[text() = "Key Performance Indicators for Job Title"]';
        this.addPerformerTracker = '//h6[text()="Add Performance Tracker"]';
        this.fieldNameTrackerLocator = 'input.oxd-input.oxd-input--active';
        this.emploeeNameLocator = '(//input[@placeholder="Type for hints..."])[1]';
        this.emploeeNameListLocator = '//div[@class="oxd-autocomplete-option"]//span';
        this.emploeeNameIconLocator = '//span[@class="oxd-userdropdown-tab"]//p';
        this.reviewersLocator = '(//input[@placeholder="Type for hints..."])[2]';
        this.reviewersListLocator = '//div[@class="oxd-autocomplete-option"]//span';
        this.myTrackersTableLocator = '//div[@class="oxd-table-body"]/div';
        this.recordsKPITableLocator = '//div[@class="oxd-table-body"]/div';
        this.tableKPIsLocator = '//div[@class="oxd-table-body"]';
        this.editKPILocator = '//p[text() = "Edit Key Performance Indicator"]';
        this.inputKPILocators = '//input[@class = "oxd-input oxd-input--active"]';

        this.page = page;
        this.menuItem;
        this.buttonForClick;
        this.dateValue;
        this.tableBody;
        this.countTable;
        this.isExist;
        this.trackerName;
        this.emploeeIconName;
        this.dateTracker;
        this.button;
        this.countRecords;
        this.name;
        this.inputName;
        this.minRate;
        this.maxRate;
        this.minRateInput;
        this.maxRateInput;
        this.row;
        this.currentUrl;
    }

    async gotoPerformance() {
        // navigate to Performance Page
        const perform_URL = process.env.PERFORMANCE;
        await this.page.goto(perform_URL);
        await this.page.waitForSelector(this.isPerformanceLocator);
    }

    async goToMyTrackers() {
        this.menuItem = await this.page.getByRole('link', { name: 'My Trackers' });
        await this.menuItem.click();
        await this.page.waitForSelector(await this.myTrackersTableLocator);
    }

    async goToKPIs() {
        this.menuItem = await this.page.locator('i.oxd-icon.bi-chevron-down').nth(0);
        await this.menuItem.click();
        this.menuItem = await this.page.getByRole('menuitem', { name: 'KPIs' });
        await this.menuItem.click();
        await this.page.waitForSelector(await this.performanceKPIsLocator);
    }

    async getAllTrackersFromTable() {
        await this.page.waitForSelector(await this.myTrackersTableLocator);
        this.tableBody = await this.page.$$(await this.myTrackersTableLocator);     
        this.countRecords = await this.tableBody.length; 
    }

    async tableRecordsCount() {
        await this.page.waitForSelector(await this.recordsKPITableLocator);
        this.tableBody = await this.page.$$(await this.recordsKPITableLocator);     
        this.countRecords = await this.tableBody.length; 
    }

    async goToConfigureTrackers() {
        this.menuItem = await this.page.locator('i.oxd-icon.bi-chevron-down').nth(0);
        await this.menuItem.click();
        this.menuItem = await this.page.getByRole('menuitem', { name: 'Trackers' });
        await this.menuItem.click();
        await this.page.waitForSelector(await this.performerTrackersLocator);
    }

    async getDateFromTable() {
        this.dateValue = await this.page.locator(this.tableDateLocator).textContent();
    }

    async getLogArrayCount() {
        this.tableBody = await this.page.locator(this.viewButtonLocator);  //(`${this.tableCellLocator}[2]/div`);
        await this.tableBody.first().waitFor();
        this.count = await this.tableBody.count();
    }

    async getEditButtons() {
        this.button = await this.page.$$(`${this.recordsKPITableLocator}//button[1]`);             // locator for edit button    
    }    

    async clickEditOneRow(row) {
        await this.page.waitForSelector(await this.recordsKPITableLocator);
        await this.getEditButtons();  
        let nameRow = await this.page.$$(`${this.recordsKPITableLocator}//div[2]`);             // locator of row names
        this.name = await nameRow[row].textContent();                                           // remember the name of the user to delete
        nameRow = await this.page.$$(`${this.recordsKPITableLocator}//div[4]`);                 // locator of all min rates
        this.minRate = await nameRow[row].textContent();
        nameRow = await this.page.$$(`${this.recordsKPITableLocator}//div[5]`);                 // locator of all max rates
        this.maxRate = await nameRow[row].textContent();
        await this.button[row].click();                                                         // delete rundom row
        await this.page.waitForSelector(await this.editKPILocator);
    }

    async getKPIName() {
        //const inputField = await this.page.locator(`(${await this.inputKPILocators})[2]`);
        const inputField = await this.page.getByRole('textbox').nth(1);
        await expect(inputField).not.toHaveValue('');
        this.inputName = await inputField.inputValue();
    }

    async getKPIMinRate() {
        const inputField = await this.page.getByRole('textbox').nth(2);
        await expect(inputField).not.toHaveValue('');
        this.minRateInput = await inputField.inputValue();
    }

    async getKPIMaxRate() {
        const inputField = await this.page.getByRole('textbox').nth(3);
        await expect(inputField).not.toHaveValue('');
        this.maxRateInput = await inputField.inputValue();
    }

    async setKPIMinRate(value) {
        const inputField = await this.page.getByRole('textbox').nth(2); //await this.page.locator('(//input)[3]');
        await inputField.fill(value);
        await this.page.locator('(//input)[3]').focus();
        await this.page.waitForTimeout(2000);
        
    }

    async setKPIMaxRate(value) {
        const inputField = await this.page.locator('(//input)[4]');
        await inputField.fill(value);
        await this.page.locator('(//input)[4]').focus();
        await this.page.waitForTimeout(2000);
      }

    async getEmploeeIconName() {
        await this.page.waitForSelector(this.emploeeNameIconLocator);
        const emploeeName = await this.page.locator(this.emploeeNameIconLocator);
        this.emploeeIconName = emploeeName.textContent();
    }

    async getViewButtons() {
        this.clickButton = this.page.locator('button', { name: 'View' });
        await this.clickButton.click();
        await this.page.waitForSelector(this.trackerLogsLocator);
    }

    async clickViewButton(row) {
        await this.tableBody.nth(row-1).click();  
        await this.page.waitForSelector(this.trackerLogsLocator);
        await this.page.locator(this.trackerLogsLocator).focus();
    }

    async clickAddLogButton() {
        this.clickButton = await this.page.getByRole('button', { name: 'Add Log' });
        await this.clickButton.click();
        await this.page.waitForSelector(this.addTrackerLogLocator);
    }

    async clickAddButton() {
        this.clickButton = await this.page.getByRole('button', { name: 'Add' });
        await this.clickButton.click();
        await this.page.waitForSelector(this.addPerformerTracker);
    }

    async clickSaveButton() {
        this.clickButton = await this.page.getByRole('button', { name: 'Save' });
        await this.clickButton.click();
        await this.page.waitForSelector(this.recordsKPITableLocator);
    }

    async fillTrackerName() {
        const fillName = await this.page.locator(this.fieldNameTrackerLocator).nth(1);                //fill user name from Faker
        this.trackerName = MyUser.userName();
        await fillName.fill(this.trackerName);
    }

    async confirmList() {                                                                               //confirm choice in drop-down list
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
    }

    async fillEmployeeName() {
        await this.getEmploeeIconName();
        const fillName = await this.page.locator(this.emploeeNameLocator);       //fild emoloee name from remembered
        await fillName.click();
        await fillName.fill(Func.getFirstWord(await this.emploeeIconName));
        await this.page.locator(this.emploeeNameLocator).focus();

        await this.page.waitForSelector(this.emploeeNameListLocator);           //wait for list of emploees names
        await this.confirmList();
    }

    async fillReviewers() {
        const fillName = await this.page.locator(this.reviewersLocator);       //fill the reviewers locator
        await fillName.click();
        await fillName.fill("a");
        await this.page.locator(this.reviewersLocator).focus();
        await this.page.waitForSelector(this.reviewersListLocator);           //wait for list of reviewers
        await this.confirmList();
    }

    async fillAddFields() {
        await this.fillTrackerName();
        await this.fillEmployeeName();
        await this.fillReviewers();
        await this.clickAnyButton("Save");
    }

    async findTrackerNameInTable() {
        await this.page.waitForSelector(await this.myTrackersTableLocator);
        this.tableBody = await this.page.$$(await this.myTrackersTableLocator);
        this.countTable = await this.tableBody.length;
        const nameTracer = await this.page.getByRole("row").filter(`{ hasText: "${this.trackerName}"`);
        const nextCell = nameTracer.getByRole('cell').nth(1);
        this.dateTracker = nextCell.textContent();
    }

    async getServerDate() {
        const serverDateString = await this.page.evaluate(async () => {
            const response = await fetch(window.location.href, {
                method: 'HEAD'
            });
            return response.headers.get('date');
        });
        return new Date(serverDateString);
    }

    async inputLog() {
        this.dateValue = this.page.locator(this.inputLogLocator);
        const logText = MyText.comment(1);
        this.dateValue.fill();
    }

    async goToEmploeeTrackers() {
        this.menuItem = this.page.getByRole('link', { name: 'Employee Trackers' });
        await this.page.waitForSelector(this.emploeeTrackersLocator);
    }

    async clickAnyButton(name) {
        this.buttonForClick = await this.page.getByText(name);
        await this.buttonForClick.click();
    }

    async addTrackerLogComment() {
        this.dateValue = await this.page.locator(this.tableDateLocator).textContent();
    }

    async getMessage(value) {
        this.strength = await this.page.locator(`//span[text()="${value}"]`);
        await this.strength.waitFor({ state: 'visible' });
    }

    async checkMinMaxRates() {
        await this.tableRecordsCount();
        const row = Func.random(this.countRecords);                       // rundom number to delete a row
        await this.clickEditOneRow(row);
        await this.setKPIMinRate("0");                                    // set MIN rate as 0%        
        await this.setKPIMaxRate("0");                                    // set MAX rate as 0%
        let noteMessage = 'Maximum Rating should be greater than Minimum Rating';
        console.log(noteMessage);
        await this.getMessage(noteMessage);
        await this.setKPIMinRate("0");                                     // set MIN rate as 0%        
        await this.setKPIMaxRate("101");                                   // set MAX rate as 101%
        noteMessage = 'Should be a number between 0-100';   
        console.log(noteMessage);                                          
        await this.getMessage(noteMessage);
        await this.setKPIMinRate("10");                                     // set MIN rate as 0%        
        await this.setKPIMaxRate("99");                                     // set MAX rate as 99%    
        await this.page.waitForTimeout(2000);
        await this.clickAnyButton("Save"); 
    }

    async inTableMinMaxRate(kpi) {
        this.isChecked = false;
        await this.tableRecordsCount();
        const nameRow = await this.page.$$(`${this.recordsKPITableLocator}//div[2]`);             // locator of row names
        const minRates = await this.page.$$(`${this.recordsKPITableLocator}//div[4]`);          // locator of all min rates
        const maxRates = await this.page.$$(`${this.recordsKPITableLocator}//div[5]`);          // locator of all max rates
        for(let i = 1; i < this.countRecords; i++) {
            if(await nameRow[i].textContent() == kpi) {
                this.row = i;
                this.minRate = await minRates[i].textContent();
                this.maxRate = await maxRates[i].textContent();
                break;
            }
        }
    }
    async checkMinMaxRatesNotSave() {
        await this.tableRecordsCount();
        const row = Func.random(this.countRecords);                       // rundom number to delete a row
        await this.clickEditOneRow(row);
        this.currentUrl = this.page.url();
        await this.setKPIMinRate("100");                                   // set MIN rate as 100%       
                await this.page.waitForTimeout(2000);
        let noteMessage = 'Minimum Rating should be less than Maximum Rating';
        console.log(noteMessage);
        await this.getMessage(noteMessage);
        await this.setKPIMaxRate("10");                                   // set MAX rate as 10%
        noteMessage = 'Maximum Rating should be greater than Minimum Rating';   
        console.log(noteMessage);                                          
        await this.getMessage(noteMessage);
                await this.page.waitForTimeout(2000);
        await this.clickAnyButton("Save"); 
    }

}