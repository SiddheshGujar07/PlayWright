interface BasePage{

url: string;
title: string;

}

interface LoginPage extends BasePage{

usernameSelector: string;
passwordSelector: string;
loginButtonSelector: string;



}

interface FreetrialPage extends BasePage{

usernameSelector: string;
submitButtonSelector: string;

}

let loginPage: LoginPage = {

  url: "/login",
    title: "Login Page",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "#login-btn"

}

let freetrialPage: FreetrialPage = {

    url: "/freetrial",
    title: "Free Trial Page",
    usernameSelector: "#username",
    submitButtonSelector: "#submit-btn"

}

console.log("URL:", loginPage.url);
console.log("Title:", loginPage.title);
console.log("Username Selector:", loginPage.usernameSelector);
console.log("Password Selector:", loginPage.passwordSelector);
console.log("Login Button Selector:", loginPage.loginButtonSelector);







