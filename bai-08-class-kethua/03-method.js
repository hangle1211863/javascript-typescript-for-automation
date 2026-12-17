const baseUrl = 'https://crm.anhtester.com';
class TestUser {
    constructor (TestUser,Email , role, loginPath)
    {
       this.email = Email;
       this.role = role;
       this.loginPath = loginPath;

    }
}
getLoginUrl()
{
   return `${baseUrl} ${this.loginPath}`;
}

describe() 
{
 console.log(`$[]`)
}
