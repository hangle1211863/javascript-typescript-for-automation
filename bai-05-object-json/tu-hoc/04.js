const customerUser = {
  email: 'customer@example.com',
  role: 'customer',
};
// đọc key ko có: ra undefine, KO báo lỗi
console.log(customerUser.phone);

// ?? Lấy giá trị mặc định khi thuộc tính thiếu
console.log(customerUser.phone ?? 'chưa có SĐT');

// ?. trả undefine nếu phía trước nó ko có gì
console.log(customerUser.company?.name);
console.log(customerUser.company?.name?? 'khách lẻ');

//ko có ?. thì chương trình dừng với TypeError
console.log(customerUser.company.name);