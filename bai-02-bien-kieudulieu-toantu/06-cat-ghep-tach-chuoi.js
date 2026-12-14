let number = 3000;
let numberString = 2000
console.log(number + numberString);

console.log("================================");
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login - Dashboard';
const pageTitleArray = pageTitle.split(' - ');
console.log(pageTitleArray);
let str1 = pageTitleArray[1];
console.log(str1);

console.log("================================");
let footer = "showing 1 to 10 of 4,354 entries";
const footerArray = footer.split(' ');
console.log(footerArray);
let str2 = footerArray[5];
console.log(str2);
let num = parseInt("4,354".replace(",", ""), 10);
console.log(num); // 4354

