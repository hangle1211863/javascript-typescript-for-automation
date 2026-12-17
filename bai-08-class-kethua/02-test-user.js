class TestUser {
    constructor (email, role, loginPath){
        this.email = email;
        this.role = role;
        this.loginPath = loginPath;
        this.isLoggedIn = false;
    }

}

const admin = new TestUser('admin@example.com', 'admin', '/admin/authentication');
const pm = new TestUser('projectmanager@example.com', 'project-manager', '/admin/authentication');
const customer = new TestUser('customer@example.com', 'customer', '/authentication/login');

console.log(admin);
console.log(pm.role, '|', customer.loginPath);

admin.isLoggedIn = true;
console.log(admin.isLoggedIn, pm.isLoggedIn);
