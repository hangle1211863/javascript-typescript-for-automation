const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

// ghep chuỗi
const firstName = 'Anh';
const lastName = 'Tester';
const fullName = firstName + ' ' + lastName;
const fullName1 = `${firstName} ${lastName}`;
console.log("Họ và tên: " + fullName);
console.log(`Họ và tên: ${fullName1}`);

console.log("================================");
let number = 3000;
let numberString = 2000
console.log(number + numberString);