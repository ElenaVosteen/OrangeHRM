import { faker } from '@faker-js/faker/locale/en';
import Func from '../func/functions.js';

class MyUser {
    constructor() {}

    static userName = () => faker.internet.username();    
    static password = () => faker.internet.password();
    static fullName = () => faker.person.fullName();
    static firstName = () => faker.person.firstName();
    static middleName = () => faker.person.middleName();
    static lastName = () => faker.person.lastName();
    static driverLic = () => String(faker.number.int(999999));
    static expireData = () => faker.date.future();
    static birthData = () => faker.date.birthdate({ mode: 'age', min: 18, max: 65 });
    static ssnNumber = () => Func.formatSSN(String(faker.number.int(999999999)));
}

export default MyUser;