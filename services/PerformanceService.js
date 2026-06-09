// Service layer for My Info Page
import Func from '../func/functions.js';

class PerformancePageService {
    constructor(performancePage) {
        this.performancePage = performancePage;
    }

    async viewMyTrackerLog() {
        await this.performancePage.getLogArrayCount();
        const count = await this.performancePage.count;
        const row = Func.random(count-1) + 1;
        this.performancePage.isExist = false;
        if (row <= count) {
            await this.performancePage.clickViewButton(row);
        } else {
            console.log(`Row index ${row} is out of bounds. Total rows: ${count}`);
        }
    }

    async checkTableEditRow() {
        await this.performancePage.tableRecordsCount();
        const row = Func.random(this.performancePage.countRecords);                         // rundom number to delete a row
        await this.performancePage.clickEditOneRow(row);                                    // go to edit one row
        await this.performancePage.getKPIName();
        await this.performancePage.getKPIMinRate();
        await this.performancePage.getKPIMaxRate();
    }

    async
}

module.exports = { PerformancePageService };