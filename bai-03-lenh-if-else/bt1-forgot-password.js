const chuoiTho = '\n            Forgot Password        ';
const chuoiDaXuLy = chuoiTho;
const giaTriMongDoi = "Forgot Password";
// Cách 1: if..else
if (chuoiDaXuLy === giaTriMongDoi) {
    console.log("PASS");
} else {
    console.log(`FAIL - Giá trị mong đợi: "${giaTriMongDoi}", giá trị thực tế: "${chuoiDaXuLy}"`);
}
console.log("================================");
// Cách 2: Toán tử 3 ngôi
const ketQua = chuoiDaXuLy === giaTriMongDoi ? "PASS" : `FAIL - Giá trị mong đợi: "${giaTriMongDoi}", giá trị thực tế: "${chuoiDaXuLy}"`;
console.log(ketQua);