const users = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

for(const user of users){
    console.log(`${user.role}-> ${user.email}`);
}
const customer = users.find((user)=> user.role='customer');
console.log(customer);

const adminAreaUsers = users.filter((user)=> user.loginPath==='/admin/authentication');
console.log(adminAreaUsers);
