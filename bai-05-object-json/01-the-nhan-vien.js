// Thẻ nhân viên: nhiều thông tin của MỘT người gom vào một Object
const nhanVien1 = {
    hoTen: 'Lê',
    tuoi: 32,
    soDienThoai: '0901234567',
    chucVu: 'Tester',
    gioiTinh:  true,
}

let hocSinh = {
    hoTen: 'An',
    tuoi: 25,
    diaChi: 'Hà Nội',
    lop: '12A1',
    diemTB: 8.5,
}
let sanPham = {
    tenSP: 'Iphone 14 Pro Max',
    gia: 30000000,
    hangSX: 'Apple',
    namSX: 2022,
    tinhTrang: 'mới',
}
console.log(nhanVien1.chucVu);
console.log(hocSinh.diemTB);
console.log(sanPham.gia + 1000000);



console.log('======================');



const nhanVien = {
  ten: 'An',
  tuoi: 25,
  soDienThoai: '0901234567',
  daKyHopDong: true,
};

console.log(nhanVien);
console.log(nhanVien.ten);
console.log(`${nhanVien.ten} ${nhanVien.tuoi} tuổi, SĐT ${nhanVien.soDienThoai}`);
console.log(`Hợp đồng: ${nhanVien.daKyHopDong ? 'Đã ký' :  'chưa ký hợp đồng'}`);

