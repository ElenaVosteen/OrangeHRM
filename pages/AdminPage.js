//const { Console } = require("console");
import MyUser from '../utils/passwordGenerator.js';
import Func from '../func/functions.js';

exports.AdminPage = class AdminPage {
    constructor(page) {
        this.isAdmin = '//h6[text()="Admin"]';
        this.userTableLocator = '//div[@class="oxd-table-card"]'; 
        this.dialogLocator = '//div[@role="dialog"]';
        this.delConfirmLocator = '//div[@id="oxd-toaster_1"]';
        this.buttonLocator = '(//button[@type="button"])';
        this.delSelectLocator = '//button[text()=" Delete Selected "]';

        this.addUserLocator = '//h6[text()="Add User"]';
        this.editUserLocator = '//h6[text()="Edit User"]';

        this.returnLocator = 'div.orangehrm-container';
        this.checkAllRows = '(//span[contains(@class,"oxd-checkbox-input")])[1]';
        this.allCheckBoxes = 'input[type="checkbox"]';
        this.tableBody = '//div[@class="oxd-table-body"]';
        this.selectTextLocator = '(//div[contains(text(),"-- Select --")])[1]';
        this.selectAdminLocator = '(//div[contains(text(),"Admin")])[1]';
        this.selectEnabledLocator = '(//div[contains(text(),"Enabled")])[1]';
        this.emploeeNameLocator = '(//input[@placeholder="Type for hints..."])[1]';
        this.emploeeNameListLocator = '//div[@class="oxd-autocomplete-option"]//span';
        this.fillPasswordLocator = '(//input[@type = "password"])';
        this.saveButtonLocator = '//button[@type="submit"]';
        this.cancelButtonLocator = '//button[text()=" Cancel "]';
        this.checkPasswordLocator = '//i[@class="oxd-icon bi-check oxd-checkbox-input-icon"]';
        this.userPasswordRowLocator = '(//div[@class="oxd-form-row user-password-row"])';
        this.fieldUserListLocator = '(//div[@class="oxd-select-wrapper"])';
        this.fieldUserListResultLocator = '(//div[@class="oxd-select-text-input"])';
        this.userNameLocator = '(//input[@class="oxd-input oxd-input--active"])';

        this.atLeast7CharactersLocator = '//span[text()="Should have at least 7 characters"]';
        this.passwordsDoNotMatchLocator = '//span[text()="Passwords do not match"]';
        this.weakLocator = '//span[text()="Weak "]';
        this.veryWeakLocator = '//span[text() ="Very Weak "]';
        this.betterLocator = '//span[text() ="Better "]';
        this.strongLocator = '//span[text() ="Strong "]';
        this.strongestLocator = '//span[text() ="Strongest "]';
        this.atLeastLowCaseLocator = '//span[text()="Your password must contain minimum 1 lower-case letter"]';
        this.atLeast1NumberLocator = '//span[text()="Your password must contain minimum 1 number"]';
              
        this.page = page;
        this.count = 0;
        this.countESS = 0;
        this.countAdmin = 0;
        this.counter = 0;
        this.countNew = 0;

        this.isEqual = false;
        this.isForm;
        this.isEmpty;
        this.userName;
        this.emploeeName;
        this.userRole;
        this.userStatus;
        this.nameRow;
        this.roleRow
        this.statRow;
        this.editName;
        this.hint;
        this.strength;
        this.tableBody;
        this.checkBoxes;
        this.tableCount;
        this.buttonDel;
        this.value;
        this.input;
        this.newPassw;
    }

    async gotoAdmin() {                                 // navigate to Admin Page
        const systemUsers = process.env.SYSTEM_USERS;
        await this.page.goto(systemUsers);
        await this.page.waitForSelector(this.isAdmin);
    }

    async getAllUserRoleFromTable() {
        await this.page.waitForSelector(this.userTableLocator);
        this.tableBody = await this.page.$$(`${this.userTableLocator}//div[3]`);        
    }

    async allCheckBoxClick() {
        await this.page.waitForSelector(this.userTableLocator);
        await this.page.locator(this.checkAllRows).click();
        await this.page.waitForSelector(this.allCheckBoxes);
        this.checkboxes = await this.page.locator(this.allCheckBoxes);      
    }

    async getAllTableStatus() {
        await this.page.waitForSelector(this.userTableLocator);
        this.tableBody = await this.page.$$(`${this.userTableLocator}//div[5]`);
    }

    async getAllTableUserName() {
        await this.page.waitForSelector(this.userTableLocator);
        this.tableBody = await this.page.$$(`${this.userTableLocator}//div[2]`);
    }

    async getDelButton() {
        this.buttonDel = await this.page.$$(`${this.userTableLocator}//div[6]//button[1]`);          // locator for delete button    
    }

    async confirmDelete() {
        await this.page.waitForSelector(this.returnLocator);                                        // return to the table
    } 

    async clickDeleteOneRow(row) {
        await this.page.waitForSelector(this.userTableLocator);
        await this.getDelButton();  
        let userNameRow = await this.page.$$(`${this.userTableLocator}//div[2]`);                   // locator of row names
        this.userName = await userNameRow[row].textContent();                                       // remember the name of the user to delete
        await this.buttonDel[row].click();                                                          // delete rundom row

        await this.page.waitForSelector(`${this.dialogLocator}//button[2]`);                        //delete button from dialog
        this.buttonDel = await this.page.locator(`${this.dialogLocator}//button[2]`);
        await this.buttonDel.click();
        this.confirmDelete();        
    }
    
    async getActions(){ 
        await this.page.waitForSelector(this.userTableLocator);                                      //wait for download table
        const tableBody = await this.page.locator(`${this.userTableLocator}//div[6]`);
        this.tableCount = await tableBody.count();        
    }

    async deleteCheckedRows(){
        await this.page.waitForSelector(`${this.buttonLocator}[6]`);                                // waiting for delete button
        let buttonDel = await this.page.getByText('Delete Selected', { exact: true });
        await buttonDel.click();
        buttonDel = await this.page.getByText('Yes, Delete', { exact: true });
        await buttonDel.click();
        this.confirmDelete();                                                                       // delete one row
        await this.page.waitForSelector(`${this.userTableLocator}//div[6]`);                        //wait for download page
    }

    async fillList(locator) {
        let textField = await this.page.locator(locator);
        await textField.click();
        this.confirmList();
        await this.page.waitForSelector(this.addUserLocator);  
    }
    
    async confirmList() {                                                                               //confirm choice in drop-down list
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
    }

    async checkAddButton() {
        await this.page.waitForSelector(this.userTableLocator);
        const tableBody = await this.page.locator(`${this.userTableLocator}//div[6]`);
        this.count = await tableBody.count();
        this.nameRow = await this.page.$$(`${this.userTableLocator}//div[4]`);

        const randName = Func.random(this.count-1);                                 //read random Emploee Name to remember
        const emploeeName = await this.nameRow[randName].textContent();             // found the random row Emploee Name
                        
        const addButton = await this.page.getByRole('button', { name: 'Add' });     //press Add button
        await addButton.click();

        await this.page.waitForSelector(this.addUserLocator);

        await this.fillList(this.selectTextLocator);                                //fill user role field
        await this.page.waitForSelector(this.selectAdminLocator);
        
        await this.fillList(this.selectTextLocator);                                //fill status field
        await this.page.waitForSelector(this.selectEnabledLocator);

        await this.fillEmployeeName(emploeeName);                                    //fill emploee name

        const fillName = await this.page.getByRole('textbox').nth(2);                //fill user name from Faker
        this.userName = MyUser.userName();
        await fillName.fill(this.userName);
        
        const passw = MyUser.password();                                          //remember password to confirm
        await this.fillPassword(passw, passw);
        await this.page.waitForSelector(this.addUserLocator);
        this.saveButton();
    }

    async fillEmployeeName(name) {
        const fillName = await this.page.locator(this.emploeeNameLocator);       //fild emoloee name from remembered
        await fillName.click();
        await fillName.fill(Func.getFirstWord(name));
        await this.page.locator(this.emploeeNameLocator).focus();

        await this.page.waitForSelector(this.emploeeNameListLocator);           //wait for list of emploees names
        await this.confirmList();
    }
    
    async tableBodyCount(){ 
        this.tableBody = await this.page.locator(`${await this.userTableLocator}//div[6]`);
        await this.tableBody.first().waitFor();
        this.count = await this.tableBody.count();
    }

    async fillPassword(newPassw, confPassw) {
        let passw = await this.page.locator(`${this.fillPasswordLocator}[1]`);    //fill password from Faker
        //await passw.click();
        await passw.fill(newPassw);
        passw = await this.page.locator(`${this.fillPasswordLocator}[2]`);        //confirm password
       // await passw.click();
        await passw.fill(confPassw);
    }

    async isTableEmpty() {
        await this.page.waitForSelector(this.userTableLocator);
        const tableBody = await this.page.locator(`${this.userTableLocator}//div[6]//button[2]`);
        this.isEmpty = await tableBody.count();
    }

    async getRoleRowArray() {
        await this.page.waitForSelector(this.userTableLocator);
        this.roleRow = await this.page.$$(`${this.userTableLocator}//div[3]`);
    }

    async getStatRowArray() {
        await this.page.waitForSelector(this.userTableLocator);
        this.statRow = await this.page.$$(`${this.userTableLocator}//div[5]`);
    }

    async getNameRowArray() {
        await this.page.waitForSelector(this.userTableLocator);
        this.nameRow = await this.page.$$(`${this.userTableLocator}//div[2]`);
    }

    async getRowUserName(row) {
        const oneRow = await this.page.$$(`${this.userTableLocator}//div[2]`);                  // locator of row names
        this.userName = await oneRow[row].textContent();                                        // remember the name of the user to delete
    }

    async getUserName() {
        this.nameRow = await Func.getTextName(this.page,`${this.userNameLocator}[2]`);
    }

    async rememberTableRow(row) {
        await this.getRowUserName(row);
        let oneRow = await this.page.$$(`${this.userTableLocator}//div[4]`);                    // locator of row names        
        this.emploeeName = await oneRow[row].textContent();                                     // remember the name of the user to delete
        oneRow = await this.page.$$(`${this.userTableLocator}//div[3]`);                        // locator of row names   
        this.userRole = await oneRow[row].textContent();
        oneRow = await this.page.$$(`${this.userTableLocator}//div[5]`);                        // locator of row names   
        this.userStatus = await oneRow[row].textContent();
    }

    async getEditButtonArray() { 
        this.buttonEdit = await this.page.$$(`${this.userTableLocator}//div[6]//button[2]`);     // array of edit button locators   
    }

    async clickEditButton(row) {
        this.getEditButtonArray();
        await this.buttonEdit[row].click();
        await this.page.waitForSelector(this.editUserLocator);                                    //wait for opening new form
    }

    async fieldFromList(number) {
        const locator = `${this.fieldUserListLocator}[${number}]//i`; 
        const result = `${this.fieldUserListResultLocator}[${number}]`;
        const arrowList = await this.page.locator(locator);
        await arrowList.click();
        this.input = await this.page.locator(result);
        await this.input.waitFor({ state: 'visible' });
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
        await this.page.waitForSelector(result);  
        this.value = await this.input.textContent();
    }

    async fieldFromListBack() {
        await this.page.keyboard.press('ArrowUp');
        await this.page.keyboard.press('Enter');
        await this.input.waitFor({ state: 'visible' });  
    }

    async fieldFromListEnd(number) {
        const result = `${this.fieldUserListResultLocator}[${number}]`;
        await this.page.waitForSelector(result);  
        await this.input.waitFor({ state: 'visible' });
    }

    async saveButton() { 
        const addButton = await this.page.locator(this.saveButtonLocator);              //press "Save" button
        await addButton.click();
        await this.page.waitForSelector(`${this.buttonLocator}[6]`);                   //wait for submitting green sign 
    }
    async cancelButton() { 
        const addButton = await this.page.locator(this.cancelButtonLocator);           //press "Cancel" button
        await addButton.click();
        await this.page.waitForSelector(`${this.buttonLocator}[4]`);                   //wait for submitting green sign 
    }

    async checkEditPassw() {
        const checkB = await this.page.locator(this.checkPasswordLocator);              //find check box
        this.isChecked = false;
        await checkB.waitFor({ state: 'visible' });
        await checkB.click();
        this.isChecked = checkB.isChecked();
    }

    async checkFormPassw() {
        await this.checkEditPassw();
        this.isForm = await this.page.locator(this.userPasswordRowLocator);
    }

    async checkEditPassword() {
        await this.checkEditPassw();
        this.isForm = await this.page.locator(`${this.userPasswordRowLocator}//input)[1]`);
        const passw = MyUser.password(); 
        await this.fillPassword(passw, passw);
        await this.saveButton();
    }

    async addButton () {
        const addButton = await this.page.getByRole('button', { name: 'Add' });                     //press Add button
        await addButton.click();        
    }

    async inputPassword() {
        const passwBody = await this.page.locator(`(${this.userPasswordRowLocator}//input)[2]`);
        this.newPassw = await passwBody.inputValue();
    }

    async getHintVeryWeak() {
        this.strength = await this.page.locator(this.veryWeakLocator);
        await this.strength.waitFor({ state: 'visible' });
    }

    async getHintWeak() {
        this.strength = this.page.locator(this.weakLocator);
        await this.strength.waitFor({ state: 'visible' });
    }

    async getHintBetter() {
        this.strength = await this.page.locator(this.betterLocator);
        await this.strength.waitFor({ state: 'visible' });
    }

    async getHintStrong() {
        this.strength = await this.page.locator(this.strongLocator);
        await this.strength.waitFor({ state: 'visible' });
    }

    async getHintStrongest() {
        this.strength = await this.page.locator(this.strongestLocator);
        await this.strength.waitFor({ state: 'visible' });
    }

    async getLowCase() {
        this.hint = await this.page.locator(this.atLeastLowCaseLocator);
        await this.hint.waitFor({ state: 'visible' });
    }

    async getHaveNumbers() {
        this.hint = await this.page.locator(this.atLeast1NumberLocator);
        await this.hint.waitFor({ state: 'visible' });
    }
    async getHint7Characters() { 
        this.hint = await this.page.locator(this.atLeast7CharactersLocator);
        await this.hint.waitFor({ state: 'visible' });
    }

    async getHintPasswordsDoNotMatch() {
        this.hint = await this.page.locator(this.passwordsDoNotMatchLocator);
        await this.hint.waitFor({ state: 'visible' });
    }

}
