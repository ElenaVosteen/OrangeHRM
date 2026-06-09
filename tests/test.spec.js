import { test, expect, chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { AdminPage } from '../pages/AdminPage.js';
import { MyInfoPage } from '../pages/MyInfoPage.js';
import { PerformPage } from '../pages/PerformancePage.js';
import 'dotenv/config';
import Func from '../func/functions.js';
import { HomePageService } from '../services/HomeService.js';
import { AdminPageService } from '../services/AdminService.js';
import { MyInfoPageService } from '../services/MyInfoService.js';
import { PerformancePageService } from '../services/PerformanceService.js';


test.use({ storageState: 'auth.json' });
test.setTimeout(70000);

test.beforeEach(async ({ page }) => {
    await page.goto(LoginPage.URL);
    //await page.waitForSelector('//h6[text()="Dashboard"]');
    await page.waitForSelector('p.oxd-userdropdown-name');
});

test('Login', async ({ page }) => {
    await expect(page).toHaveURL(LoginPage.URL);
});

//*****  Home Page tests

test('CountQuickLaunch', async ({ page }) => {
    const home = new HomePage(page);
    await home.verifyQuickLaunchCount();
    expect(await home.allQuickLanch).toEqual(6);
});

test('EmptyBuzzLatestPosts', async ({ page }) => {
    const home = new HomePage(page);
    const homeService = new HomePageService(home);
    await homeService.verifyBuzzLatestPostsHaveText();
    expect(home.isEmptyText).not.toBeTruthy();
});

test('CountBuzzLatestPosts', async ({ page }) => {
    const home = new HomePage(page);
    await home.verifyBuzzLatestPostsCount();
    expect(home.allLatestPosts).toBeGreaterThanOrEqual(4);
});

test('LeftMenuCount', async ({ page }) => {
    const home = new HomePage(page);
    await home.verifyLeftMenuCount();
    expect(home.allLeftMenu).toBeGreaterThanOrEqual(12);
});

test('LeftSearchEmpty', async ({ page }) => {
    const home = new HomePage(page);
    const homeService = new HomePageService(home);
    await homeService.verifyLeftSearchEmpty();
    expect(home.isEmptyText).toBeTruthy();
});

test('LeftSearchIncludeLetter', async ({ page }) => {
    const home = new HomePage(page);
    const homeService = new HomePageService(home);
    //start with letter "A"
    let code = 65;
    for (let i = 0; i < 26; i++) {
        home.char = await String.fromCharCode(code);
        console.log(home.char);
        home.isEmptyText = false;
        await homeService.ifLeftSearchInclLetter();
        expect(home.isEmptyText).not.toBeTruthy();
        code++;
    }
});

test('LeftSearchItem', async ({ page }) => {
    const home = new HomePage(page);
    const homeService = new HomePageService(home);
    await homeService.verifyEnterItem();
    expect(home.isEmptyText).toBeTruthy();
});

test('ClickButtonChevron', async ({ page }) => {
    const home = new HomePage(page);
    await home.verifyButtonChevronLeft();
    await expect(home.fillSearch).toHaveClass('oxd-input oxd-input--active toggled');
    await home.verifyButtonChevronRight();
    await expect(home.fillSearch).toHaveClass('oxd-input oxd-input--active');
});

test('VerifyHelpLink', async ({ page }) => {
    const home = new HomePage(page);
    await home.verifyHelpLink();
    const help_URL  = process.env.HELP_URL;
    await expect(home.newTab).toHaveURL(help_URL);
});

//*****  Admin Page tests

test('gotoAdmin', async ({ page }) => {
    const adm = new AdminPage(page);
    await adm.gotoAdmin();
    const users_URL  = process.env.SYSTEM_USERS;
    await expect(page).toHaveURL(users_URL);
});

test('tableAdminIsNotEmpty', async ({ page }) => {
    const adm = new AdminPage(page);
    await adm.gotoAdmin();
    await expect(page.locator(adm.tableBody)).not.toBeEmpty();
});

test('tableAdminRow', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableIsUserRole();
    console.log(adm.countAdmin + "  -  " + adm.countESS);
});

test('allCheckboxCheck', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.allCheckBoxTable();
    await expect(adm.count - 1).toEqual(adm.counter);
});

test('checkStatus', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableIsStatus();
    await expect(adm.isEqual).toBeTruthy();
});

test('deleteRow', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableDeleteRow();
    await expect(adm.isEqual).not.toBeTruthy();                 // in the table no row that it was remembered before deleting
});

test('deleteAdminRow', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkDeleteAdminRow();
    await expect(adm.tableCount).toEqual(adm.countNew);          // the number of the rows are the same)
});

test('deleteAllRows', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableDeleteAllRows();
    await expect(adm.count).toEqual(1);                    // just 1 header checked (all the rows in the table are deleted)
});

test('checkAddButton', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await adm.checkAddButton();
    await admService.userNameInTable(adm.userName);
    await expect(adm.isChecked).toBeTruthy();              // the number of the rows are the same)
});

test('editRow1', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableEditRow();
    await adm.getUserName();
    expect(adm.userName).toEqual(adm.userName); 
});

test('checkEditFields', async ({ page }) => {
    const adm = new AdminPage(page);
    await adm.gotoAdmin();
    await adm.checkTableEditRow();
    //check User Name
    let name = await Func.getTextName(adm.page, '(//input[@class="oxd-input oxd-input--active"])[2]');
    expect(name).toEqual(adm.userName);
    //check Emploee Name
    name = await Func.getTextName(adm.page, '//input[@placeholder="Type for hints..."]');
    expect(name).toContain(Func.getFirstWord(adm.emploeeName));
    //check User Role and Status
    name = await Func.getTextContent(adm.page, '(//div[@class="oxd-select-text-input"])[1]');
    expect(name).toEqual(adm.userRole);
    name = await Func.getTextContent(adm.page, '(//div[@class="oxd-select-text-input"])[2]');
    expect(name).toEqual(adm.userStatus);
});

test('editUserRole', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableEditRow();
    await admService.editOneFieldFromList(await adm.userRole);                 // change User Role from List
    await adm.saveButton();
    await admService.userRoleInTable(await adm.userName);
    await expect(adm.isChecked).toBeTruthy();                                   // User Role is different and User Name is the same)
});

test('editUserStatus', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableEditRow();
    await admService.editOneFieldFromList(await adm.userStatus);               // change Status from List
    await adm.saveButton();
    await admService.userStatusInTable(adm.userName);
    await expect(adm.isChecked).toBeTruthy();                                   // User Status is different and User Name is the same)
});

test('checkBoxPassword', async ({ page }) => {
    const adm = new AdminPage(page);
    await adm.gotoAdmin();
    await adm.checkTableEditRow();
    await adm.checkFormPassw();
    await expect(await adm.isChecked).toBeTruthy();                           //CheckBox "Change Password" is checked
    await expect(await adm.isForm).toBeVisible();                             //The form to change the password is visible
});

test('checkEditPassword', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableEditRow();

    await adm.checkEditPassword();                                           //change password
    await admService.userNameInTable(await adm.userName);
    await expect(await adm.isChecked).toBeTruthy();                          // the number of the rows are the same)

});

test('editUserAll', async ({ page }) => {                                   /// ********************    STOPPED here !!!
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await admService.checkTableEditRow();

    const name = "A";
    await admService.editOneFieldFromList(await adm.userRole);
    await admService.editOneFieldFromList(await adm.userStatus);
    await adm.fillEmployeeName(name);                                         //change Emploee Name
    await adm.saveButton();

    await admService.userRoleInTable(await adm.userName);
    await expect(await adm.isChecked).toBeTruthy();                           // User Role is different and User Name is the same)
    await admService.userStatusInTable(await adm.userName);
    await expect(await adm.isChecked).toBeTruthy();                           // User Status is different and User Name is the same)
});


test('checkPassword', async ({ page }) => {
    const adm = new AdminPage(page);
    const admService = new AdminPageService(adm);
    await adm.gotoAdmin();
    await adm.addButton();
    await admService.checkPassword('AAA', 'AAA');                                           // Very Weak + Should have at least 7 characters
    await expect(adm.hint.isVisible()).toBeTruthy();  
    await expect(adm.strength.isVisible()).toBeTruthy();
    await admService.checkPassword('1234567', '1234567',);                                   // Without letters
    await expect(adm.hint.isVisible()).toBeTruthy();  
    await expect(adm.strength.isVisible()).toBeTruthy();
    await admService.checkPassword('abcdefg', 'abcdefg');                                    // Without numbers
    await expect(adm.hint.isVisible()).toBeTruthy();  
    await expect(adm.strength.isVisible()).toBeTruthy(); 
    await admService.checkPassword('ABCDEF11', 'ABCDEF11');                                 // Need low case character
    await expect(adm.hint.isVisible()).toBeTruthy();  
    await expect(adm.strength.isVisible()).toBeTruthy();
    await admService.checkPassword('abcd1234567!', 'abcd1234567!');                         // Better
    await expect(await adm.hint.isVisible()).not.toBeTruthy();  
    await expect(await adm.strength.isVisible()).toBeTruthy();
    await admService.checkPassword('ABCDEFabcdef0123', 'ABCDEFabcdef0123');                 // Strong
    await expect(await adm.hint.isVisible()).not.toBeTruthy();  
    await expect(await adm.strength.isVisible()).toBeTruthy();
    await admService.checkPassword('ABCDEFabcdef01234!', 'ABCDEFabcdef01234!');             // Strongest
    await expect(await adm.hint.isVisible()).not.toBeTruthy();  
    await expect(await adm.strength.isVisible()).toBeTruthy();
    await admService.checkPassword('1234', '1234567');                                      // Do not matchb
    await expect(await adm.hint.isVisible()).toBeTruthy();  
});

//*****  My Info Tests
test('gotoMyInfo', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    const userID = process.env.ID_USER;
    const myInfo_URL  = `${process.env.MY_INFO}${userID}`;
    await myinfo.gotoMyInfo(myInfo_URL);
    await expect(page).toHaveURL(myInfo_URL);
});

test('checkEmploeeName', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    await myinfo.gotoMyInfo();
    await myinfo.getEmploeeName();
    await myinfo.getFirstName();
    await expect(await myinfo.emploeeName).toContainEqual(await myinfo.firstName);
});

test('changeMyInfoPersonalDetails', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    const myinfoService = new MyInfoPageService(myinfo);
    await myinfo.gotoMyInfo();
    await myinfo.setFirstName();
    await myinfo.setMiddleName();
    await myinfo.setLastName();
    await myinfo.getEmploeeName();
    await myinfo.setEmploeeId();
    await myinfo.setOtherId();
    await myinfo.setDriverLic();
    await myinfo.setLicExpire();
    await myinfo.setNationality();
    await myinfo.setMarriageStatus();
    await myinfo.setDateBirth();
    await myinfoService.setGender();
    // Save   
    await myinfo.saveButton(myinfo.saveButton1Locator);
    await myinfo.getFirstName();
    await expect(await myinfo.emploeeName).toContain(await myinfo.firstName);
});

test('changeMyInfoCustomFields', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    const myinfoService = new MyInfoPageService(myinfo);
    const bloodType = myinfo.bloodType;
    const testField = myinfo.testField;
    await myinfo.gotoMyInfo();
    await myinfo.getBloodType();
    await myinfo.getTestField();
    await myinfo.setBloodType();
    await myinfo.setTestField();
    await myinfo.saveButton(myinfo.saveButton2Locator);
    await myinfo.getBloodType();
    await myinfo.getTestField();
    await expect(bloodType).not.toEqual(await myinfo.bloodType);
    await expect(testField).not.toEqual(await myinfo.testField);    
});

test('attachField', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    await myinfo.gotoMyInfo();
    await myinfo.countAttachFiles(1);
    await myinfo.addAttachment();
    await myinfo.checkSizeBefoUpload();
    await expect(myinfo.fileSize).toBeLessThan(5 * 1024 * 1024);                            // 5MB Uploading file limit check
    await myinfo.saveButton(await myinfo.saveButton3Locator);
    await expect(await myinfo.rows).toHaveCount(await myinfo.count + 1);  
    await myinfo.countAttachFiles(2);
    await expect(await myinfo.count + 1).toEqual(await myinfo.newCount);

});

test('downloadAttachedFile', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    const myinfoService = new MyInfoPageService(myinfo);
    await myinfo.gotoMyInfo();
    await myinfoService.checkDownloadFile();
    await expect(myinfo.isExist).toBeTruthy();
});

test('deletedAttachedFile', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    const myinfoService = new MyInfoPageService(myinfo);
    await myinfo.gotoMyInfo();
    await myinfo.countAttachFiles(1)
    await myinfoService.checkDeleteFile();
    if(myinfo.beforeCount>0) {                                                              // ✅ wait until row count decreases if count > 0
        await expect(myinfo.rows).toHaveCount(await myinfo.beforeCount - 1);                // waithing while the page reload
        console.log(`Row deleted. New count: ${await myinfo.beforeCount - 1}`);
        await myinfo.countAttachFiles(2);
        await expect(await myinfo.newCount + 1).toEqual(await myinfo.count);
    } else {
        await myinfo.countAttachFiles(2);
        await expect(await myinfo.newCount).toEqual(await myinfo.count);
    }
});


test('jobFieldsIsEnabled', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    await myinfo.gotoMyInfo();
    await myinfo.gotoJob();
    await myinfo.getFieldData(2);
    await expect(await myinfo.fieldText).toBeDisabled();
    for(let i=0; i<=4; i++) {
        await myinfo.getFieldText(i);
        await expect(await myinfo.fieldText).toHaveClass(/disabled/);
    }
});

test('JobDetailsIncludeEmployment', async ({ page }) => {
    const myinfo = new MyInfoPage(page);
    await myinfo.gotoMyInfo();
    await myinfo.gotoJob();
    await myinfo.switchEmployer();
    await myinfo.getFieldData(3);                                   // Contract Start Date
    await expect(await myinfo.fieldText).toBeDisabled();
    await myinfo.getFieldData(4);                                   // Contract End Date
    await expect(await myinfo.fieldText).toBeDisabled();
    await myinfo. getFieldFileInput();                              // Contract Details
    await expect(await myinfo.fieldText).toHaveClass(/disabled/);
})

//*****  Performance Page Tests

test('GoToPerformance', async ({ page }) => {
    const perform = new PerformPage(page);
    const perform_URL = process.env.PERFORMANCE;
    await perform.gotoPerformance();
    await expect(page).toHaveURL(perform_URL);
})

test('PerformanceFormatDate', async ({ page }) => {
    const perform = new PerformPage(page);
    await perform.gotoPerformance();
    await perform.goToMyTrackers();
    await perform.getDateFromTable();
    await expect(perform.dateValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
})

test('ViewMyTrackerLog', async ({ page }) => {
    const perform = new PerformPage(page);
    const performService = new PerformancePageService(perform);
    await perform.gotoPerformance();
    await perform.goToMyTrackers();
    await performService.viewMyTrackerLog();
})

test('AddMyTrackerLog', async ({ page }) => {
    const perform = new PerformPage(page);
    await perform.gotoPerformance();
    await perform.goToMyTrackers();
    await perform.getAllTrackersFromTable();
    const oldCount = await perform.countRecords;
    await perform.goToConfigureTrackers();
    await perform.clickAddButton();
    await perform.fillAddFields();
    await perform.goToMyTrackers();
    await perform.getAllTrackersFromTable();
    await expect(oldCount + 1).toEqual(await perform.countRecords);

})

test('CheckDataTrackerLog', async ({ page }) => {
    const perform = new PerformPage(page);
    await perform.gotoPerformance();
    await perform.goToMyTrackers();
    await perform.getAllTrackersFromTable();
    const oldCount = await perform.countTable;
    const today = await perform.getServerDate();
    const formattedDate = Func.formatServerDate(today);
    await perform.goToConfigureTrackers();
    await perform.clickAddButton();
    await perform.fillAddFields();
    await perform.goToMyTrackers();
    await perform.findTrackerNameInTable();
    await expect(await perform.dateTracker).toEqual(formattedDate);

})

test('ChecKPIsEditFields', async ({ page }) => {
    const perform = new PerformPage(page);
    const performService = new PerformancePageService(perform);
    await perform.gotoPerformance();
    await perform.goToKPIs();
    await performService.checkTableEditRow();
    await expect(await perform.name).toEqual(await perform.inputName);
    await expect(await perform.minRateInput).toEqual(await perform.minRate);
    await expect(await perform.maxRateInput).toEqual(await perform.maxRate);

})

test('ChecKPIsMinRate', async ({ page }) => {
    const perform = new PerformPage(page);
    const performService = new PerformancePageService(perform);
    await perform.gotoPerformance();
    await perform.goToKPIs();
    await performService.checkTableEditRow();
    await perform.getKPIMinRate();
    await expect(await perform.inputName).toEqual(await perform.minRate);

})

test.only('ChecKPIsRates', async ({ page }) => {
    const perform = new PerformPage(page);
    await perform.gotoPerformance();
    await perform.goToKPIs();
    await perform.checkMinMaxRates();
    await perform.inTableMinMaxRate(await perform.name);
    await expect(await perform.minRate).toEqual("10");

})

test.only('ChecKPIsRatesNotSave', async ({ page }) => {
    const perform = new PerformPage(page);
    await perform.gotoPerformance();
    await perform.goToKPIs();
    await perform.checkMinMaxRatesNotSave();
    await expect(perform.page.url()).toBe(perform.currentUrl);

})