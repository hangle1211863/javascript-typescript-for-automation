const adminUser = {
  email: process.env.ADMIN_EMAIL ?? 'admin@example.com',
  role: 'admin',
  loginPath: '/admin/authentication',
  'display-name': 'Admin Anh Tester',
};
console.log(adminUser['display-name']);
//khi tên key nằm trong 1 biến
const field = 'loginPath'
console.log(adminUser[field]);