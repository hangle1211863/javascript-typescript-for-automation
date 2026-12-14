const defaultUser = { email: 'admin@example.com', role: 'admin', profile: { language: 'en' } };
const customer = { role: 'customer', ...defaultUser}; /
//Dòng 2: sai (01) sai thứ tự nên customer.role = customer có thể bị ghi đè bởi ...defaultUser thành role.customer = 'admin'
console.log(customer.role);
const copy = { ...defaultUser };
copy.profile.language = 'vi';
//Dòng 6: sai (02) copy.profile.language = 'vi' sẽ thay đổi defaultUser.profile.language = 'vi' vì cả 2 cùng trỏ đến 1 object profile
console.log(defaultUser.profile.language);
const sameData = { role: 'admin' };
console.log(sameData === { role: 'admin' });
// Dòng 10: sai (03) so sánh 2 object khác nhau, nên luôn trả về false
console.log(defaultUser.company.name);
// Dòng 12: sai (04) defaultUser không có thuộc tính company, nên sẽ báo lỗi undefined khi truy cập defaultUser.company.name
const user = JSON.parse(defaultUser);
// Dòng 14: sai (05) defaultUser là object, không phải string JSON, nên JSON.parse sẽ báo lỗi
console.log(user.email);