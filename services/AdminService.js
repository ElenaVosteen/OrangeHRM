// Service layer for Admin Page
import Func from '../func/functions.js';

class AdminPageService {
    constructor(adminPage) {
        this.adminPage = adminPage;
    }

    async checkTableIsUserRole() {
        await this.adminPage.getAllUserRoleFromTable();
        this.adminPage.count = this.adminPage.tableBody.lengh;
        this.adminPage.countESS = 0;
        this.adminPage.countAdmin = 0;
        for (let row of this.adminPage.tableBody) {
            if (await row.textContent() == 'ESS') {
                this.adminPage.countESS++;
            } else if (await row.textContent() == 'Admin') {
                this.adminPage.countAdmin++;
            }
        }
    }

    async allCheckBoxTable() {
        await this.adminPage.allCheckBoxClick();
        this.adminPage.count = await this.adminPage.checkboxes.count();
        for (let i = 0; i < this.adminPage.count; i++) {
            if (await this.adminPage.checkboxes.nth(i).isChecked()) {
                this.adminPage.counter++;
            }
        }
    }

    async checkTableIsStatus() {
        await this.adminPage.getAllTableStatus();
        this.adminPage.isEqual = false;
        for (let row of this.adminPage.tableBody) {
            if (await row.textContent() == 'Enabled' || await row.textContent() == 'Disabled') {
                this.adminPage.isEqual = true;
            } else {
                this.adminPage.isEqual = false;
                break;
            }
        }
    }

    async checkTableDeleteAllRows() {
        await this.adminPage.getActions();
        if(this.adminPage.tableCount > 1) {
            await this.allCheckBoxTable();                                                              // if all boxex are checked
            await this.adminPage.deleteCheckedRows();                                                   // count the rows in the table
        }
        await this.adminPage.getAllTableUserName();                                                     // get all rows from the table
        this.adminPage.count = this.adminPage.tableBody.length;                                                   // count how many rows are there
    }

    async checkDeleteAdminRow() {
        await this.adminPage.getActions();
        await this.adminPage.getAllTableUserName();
        for(let i = 1; i <= this.adminPage.tableCount; i++) {
            if(await this.adminPage.tableBody[i - 1].textContent() == "Admin") {                        // found the row where is Admin
                this.adminPage.adminRow = i;
                break;
            }
        }
        if(this.adminPage.adminRow > 0) {
            await this.adminPage.getDelButton();
            await this.adminPage.buttonDel[this.adminPage.adminRow - 1].click();                                  // delete random row
            await this.adminPage.page.waitForSelector(this.adminPage.delConfirmLocator);                          // confirmation of deleting
            await this.adminPage.page.waitForSelector(this.adminPage.returnLocator);                              // return to the table
        }
        this.adminPage.countNew = await this.adminPage.tableBody.length;                                          // count the new rows
    }

    async editOneFieldFromList(field) {
        let i = 0;
        switch (field) {
            case this.adminPage.userRole:
                i = 1;
                break;
            case this.adminPage.userStatus:
                i = 2;
                break;
        }
        await this.adminPage.fieldFromList(i);
        if(await this.adminPage.value == field) {
            await this.adminPage.fieldFromListBack();
        }
        await this.adminPage.fieldFromListEnd(i);
    }

    async checkTableDeleteRow() {
        await this.adminPage.tableBodyCount();
        const row = Func.random(this.adminPage.count);                                                          // rundom number to delete a row
        await this.adminPage.clickDeleteOneRow(row);                                                            // delete one row
        const countNew = await this.adminPage.tableBody.count();                                                // count the new rows
        await this.adminPage.getNameRow();                                                                      // get all the Names from table
        for(let i = 1; i < countNew; i++) {
            if(await this.adminPage.nameRow[i].textContent() == this.adminPage.userName) {
                this.adminPage.isEqual = true;
                break;
            }
        }
    }

    async userNameInTable(user) {
        this.adminPage.isChecked = false;
        await this.adminPage.tableBodyCount();
        await this.adminPage.getNameRowArray(); 
        for(let i = 1; i < this.adminPage.count; i++) {
            if(await this.adminPage.nameRow[i].textContent() == user) {
                this.adminPage.isChecked = true;
                break;
            }
        }
    }

    async clickEditOneRow(row) {
        await this.adminPage.isTableEmpty();
        if(this.adminPage.isEmpty > 0) {
            await this.adminPage.getEditButtonArray();
            await this.adminPage.rememberTableRow(row);
            await this.adminPage.clickEditButton(row);                                              // edit rundom row
        }
    }
    
    async checkTableEditRow() {
        await this.adminPage.tableBodyCount();
        const row = Func.random(this.adminPage.count);                                              // rundom number to choose a row
        await this.clickEditOneRow(row);
    } 

    async userRoleInTable(user) {
        this.adminPage.isChecked = false;
        await this.adminPage.tableBodyCount();
        await this.adminPage.getNameRowArray();
        await this.adminPage.getRoleRowArray();
        const count = await this.adminPage.roleRow.length;
        let userN;
        let roleN;
        for(let i = 0; i < count; i++) {
            userN = await this.adminPage.nameRow[i].textContent();
            roleN = await this.adminPage.roleRow[i].textContent();
              // console.log(`User Role user in table  ${userN} and user random = ${user}`);
            if(await userN == user) {
                if(await roleN != await this.adminPage.userRole) {
                    this.adminPage.isChecked = true;
                    //console.log("True Role");
                    break;
                }
            }
        }
    }

    async userStatusInTable(user) {
        this.adminPage.isChecked = false;
        await this.adminPage.tableBodyCount();                                          //count rows in the table
        await this.adminPage.getNameRowArray();
        await this.adminPage.getStatRowArray();
        const count = await this.adminPage.statRow.length;
        let userN;
        let statN;  
        for(let i = 0; i < count; i++) {
            userN = await this.adminPage.nameRow[i].textContent();
            statN = await this.adminPage.statRow[i].textContent();
            if(await userN == user) {
                if(await statN != await this.adminPage.userStatus) {
                    this.adminPage.isChecked = true;
                    break;
                }
                break;                    
            }

        }
    }

    async checkPassword(value, confirm) {
        await this.adminPage.fillPassword(value, confirm);
        await this.adminPage.inputPassword();
        //await this.adminPage.getHint7Characters();
        if(value != confirm) {
            // Passwords do not match
            console.log('Passwords do not match');
            await this.adminPage.getHintPasswordsDoNotMatch();
        } else { 
            if(this.adminPage.newPassw.length < 7) {
                  // Very Weak
                console.log('Very Weak');
                await this.adminPage.getHintVeryWeak();
                await this.adminPage.getHint7Characters();
            } else // Strongest
            if(this.adminPage.newPassw.length >= 18 && (/^[0-9a-zA-Z!@#$%^&*(),.?":{}|<>]+$/.test(this.adminPage.newPassw))) {
                console.log('Strongest');
                await this.adminPage.getHintStrongest();
           } else // Strong
            if(this.adminPage.newPassw.length >= 17 && (/^[0-9a-z|<>]+$/.test(this.adminPage.newPassw))) {
                console.log('Strong');
                await this.adminPage.getHintStrong();
            } else // Strong
            if(this.adminPage.newPassw.length >= 15 && (/^[0-9a-zA-Z]+$/.test(this.adminPage.newPassw))) {
                console.log('Strong');
                await this.adminPage.getHintStrong();
            } else // Strong
            if(this.adminPage.newPassw.length > 12 && (/^[0-9a-zA-Z!@#$%^&*(),.?":{}|<>]+$/.test(this.adminPage.newPassw))) {
                console.log('Strong');
                await this.adminPage.getHintStrong();
            } else // Better
            if(this.adminPage.newPassw.length > 10 && (/^[0-9a-zA-Z!@#$%^&*(),.?":{}|<>]+$/.test(this.adminPage.newPassw))) {
                console.log('Better');
                await this.adminPage.getHintBetter();
            } else if(/^[0-9A-Z]+$/.test(this.adminPage.newPassw)) {
                // Very Weak without low case letters
                console.log('Very Weak without low case letters');
                await this.adminPage.getHintVeryWeak();
                await this.adminPage.getLowCase();
            } else if(/^[a-zA-Z]+$/.test(this.adminPage.newPassw)) {
                // Very Weak without numbers
                console.log('Very Weak without numbers');
                await this.adminPage.getHintVeryWeak();
                await this.adminPage.getHaveNumbers();
            } else if(/^[a-z0-9]+$/.test(this.adminPage.newPassw)) {
                console.log('Weak');
                await this.adminPage.getHintWeak();
            } else if(/^[A-Z0-9]+$/.test(this.adminPage.newPassw)) {
                console.log('Very Weak without low case letters');
                await this.adminPage.getHintWeak();
                await this.adminPage.getLowCase();
            } 
        }
    }


}

module.exports = { AdminPageService };