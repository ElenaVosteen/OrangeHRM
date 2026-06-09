    import { expect } from '@playwright/test';

    // random number
    export function random(count) {
        const value = Math.floor(Math.random() * count);
        return value;
    }

    export function randLetter() {
        const value = Math.floor(Math.random() * 26);
        return String.fromCharCode(value);
    }

    //get name from text field
    export async function getTextName(page, locator) {
        const input = page.locator(locator);
        await input.waitFor({ state: 'visible' });
        const value = await input.inputValue();
        return value;
    }

    //get name from list field
    export async function getTextContent(page, locator) {
        let input = await page.locator(locator);
        await input.waitFor({ state: 'visible' });
        const value = await input.textContent();
        return value;
    }

    //get the first word from a string
    export function getFirstWord(text) {
        if (typeof text !== "string") return "";
        // Remove leading/trailing spaces
        text = text.trim();
        // If string is empty after trimming
        if (text.length === 0) return "";
        // Split by spaces and return the first element
        return text.split(/\s+/)[0];
    }

    export function formatLocal(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    export function formatServerDate(value) {
        const year = value.getFullYear();
        const month = String(value.getMonth() + 1).padStart(2, '0');
        const day = String(value.getUTCDate()).padStart(2, '0');
        return `${year}-${day}-${month}`;
    }


    export function dateFormat(str) {  //doesnt work yet
        const year = str.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    export function formatSSN(number) {
        const first = number.substring(0,3);
        const second = number.substring(3,5);
        const third = number.substring(5);
        return `${first}-${second}-${third}`;
    }

    const Func = {
        random,
        randLetter,
        getTextName,
        getTextContent,
        getFirstWord,
        formatLocal,
        formatServerDate,
        dateFormat,
        formatSSN,
    };
    
    export default Func;
