const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  tempNote: 'ghi chú tạm',
};
adminUser.role = 'project-manager';
adminUser.isActive = true;
delete adminUser.tempNote

console.log(adminUser);

adminUser = {email: 'khac@example.com'}