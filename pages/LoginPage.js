exports.LoginPage = class LoginPage {
    static URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';

    constructor(page){
        this.page = page;
        this.usernameInput = '//input[@name="username"]';
        this.passwordInput = '//input[@name="password"]';
        this.loginButton = "button";
    }
    
    async gotoLoginPage(){
        const baseURL  = process.env.BASE_URL;
        await this.page.goto(baseURL); //https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }

    async login(username, password){
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.click(this.loginButton);
     }
}

/*
exports.LoginPage = class LoginPage {
This line of code defines the LoginPage class and makes it available to other modules via exports. This means the LoginPage class can be imported and used in other project files.

constructor(page)
A constructor is a special class method that is called when creating a new object of that class. In this case, the constructor accepts a single argument, "page," which represents a Playwright page object. This page object is used to manage and interact with the web page in tests.


this.page = page;
Within the constructor, the this.page property is initialized. The this keyword in the context of a class refers to the current instance of the class object. By using this.page = page;, we save the page object passed to the constructor into the page property of the current LoginPage object. This allows the passed page to be used in other methods of the LoginPage class.
*/