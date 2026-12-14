const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];
const getEmails = (list) => { list.map((user) => user.email); };
// sai (01) Dòng 5 thiếu return
console.log(getEmails(users));
const createResult = (status) => { status: status };
// sai (02) dòng 8: {} sau => là thân hàm, không phải Object, sẽ trả undefined
function buildUrl(baseUrl = 'https://crm.anhtester.com', path) {
  return `${baseUrl}${path}`;
}
// sai (03) dòng 10: tham số mặc định đứng trước tham số bắt buộc
console.log(buildUrl('/admin/authentication'));
function getRole() {
  return users[0].role;
}
console.log(getRole);
// sai (04) dòng này chỉ in ra hàm chứ chưa gọi hàm
function done() {
  console.log('xong');
}
setTimeout(done(), 100)
// sai (05) dòng 23: truyền kết quả done() thay vì truyền hàm done làm callback

