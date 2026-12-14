const fs = require("fs");
const jsonText = fs.readFileSync("./bai-05-object-json/bai-tap/data/users.json", "utf-8");
const users = JSON.parse(jsonText);
//filter các tài khoảng đang hoạt động
const activeUsers = users.filter((user) => user.isActive === true);
console.log(activeUsers);
// dùng for...of và lấy nhanh { email, role } để in mỗi tài khoản một dòng
for (const {email,role} of activeUsers) {
    console.log(`Email: ${email}, Role: ${role}`);
}