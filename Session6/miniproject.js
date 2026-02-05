let taiKhoan = "admin";
let matKhau = "12345";
let soLanSai = 0;
let dangNhapThanhCong = false;

while (soLanSai < 3) {
    let nhapTaiKhoan = prompt("Nhập tài khoản:");
    let nhapMatKhau = prompt("Nhập mật khẩu:");

    if (nhapTaiKhoan === taiKhoan && nhapMatKhau === matKhau) {
        alert("Đăng nhập thành công!");
        dangNhapThanhCong = true;
        break;
    } else {
        soLanSai++;
        alert(`Sai thông tin. Bạn còn ${3 - soLanSai} lần`);
    }
}

if (!dangNhapThanhCong) {
    alert("Tài khoản đã bị khóa");
} else {
    let danhSachSach = ["Toán", "Văn", "Anh"];
    let dangChay = true;

    while (dangChay) {
        let luaChon = prompt(
`===== MENU =====
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Nhập lựa chọn (1-7):`
        );

        switch (luaChon) {
            case "1":
                let nhapSach = prompt("Nhập tên sách (cách nhau bằng dấu phẩy):");
                let sachMoi = nhapSach.split(",");

                for (let i = 0; i < sachMoi.length; i++) {
                    let tenSach = sachMoi[i].trim();
                    if (tenSach !== "") {
                        danhSachSach.push(tenSach);
                    }
                }

                alert(`Đã thêm ${sachMoi.length} sách vào kho`);
                break;

            case "2":
                console.log("===== DANH SÁCH SÁCH =====");
                for (let i = 0; i < danhSachSach.length; i++) {
                    console.log(`${i + 1}. ${danhSachSach[i]}`);
                }
                break;

            case "3":
                let sachCanTim = prompt("Nhập tên sách cần tìm:");
                let viTriTim = danhSachSach.indexOf(sachCanTim);

                if (viTriTim !== -1) {
                    alert(`Sách "${sachCanTim}" được tìm thấy tại vị trí ${viTriTim}`);
                } else {
                    alert("Không tìm thấy sách");
                }
                break;

            case "4":
                let sachCu = prompt("Nhập tên sách cần sửa:");
                let viTriSua = danhSachSach.indexOf(sachCu);

                if (viTriSua !== -1) {
                    let sachMoiTen = prompt("Nhập tên sách mới:");
                    danhSachSach[viTriSua] = sachMoiTen;
                    alert("Cập nhật sách thành công");
                } else {
                    alert("Sách không tồn tại");
                }
                break;

            case "5":
                danhSachSach.reverse();
                console.log("===== KỆ SÁCH SAU KHI ĐẢO =====");
                for (let i = 0; i < danhSachSach.length; i++) {
                    console.log(`Index ${i}: ${danhSachSach[i]}`);
                }
                break;

            case "6":
                let sachChiNhanh = ["Sách Kỹ Năng", "Truyện Tranh"];
                danhSachSach = danhSachSach.concat(sachChiNhanh);
                alert("Đã gộp kho sách thành công");
                break;

            case "7":
                alert("Hẹn gặp lại!");
                dangChay = false;
                break;

            default:
                alert("Lựa chọn không hợp lệ");
        }
    }
}
