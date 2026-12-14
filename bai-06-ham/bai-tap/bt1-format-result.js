//Viết arrow function formatResult({ name, status, durationMs = 0 }) trả về một chuỗi
const formatResult = ({ name, status, durationMs = 0 }) => {
  return `${status} | ${name} | ${durationMs} ms`;
};
// hàm printAll(list, formatter) in kết quả của formatter cho từng phần tử
const printAll = (list, formatter) => {
  for (const item of list) {
    console.log(formatter(item));
  }
};
const results = [
  { status: "PASS", name: "Mở trang đăng nhập Admin", durationMs: 1250 },
  { status: "FAIL", name: "Đăng nhập sai mật khẩu", durationMs: 980 },
  { status: "PASS", name: "Mở trang đăng nhập Customer" },
];
printAll(results, formatResult)
