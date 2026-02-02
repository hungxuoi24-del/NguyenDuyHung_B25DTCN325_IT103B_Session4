let useName = "";
let passWord = "";
let soLanNhap = 0;

do {
    useName = prompt("Tài khoản: ");
    passWord = prompt("Nhập mật khẩu: ");
    if (useName === "admin" && passWord === "12345") {
        break;
    } else if (useName !== "admin") {
        alert("Lỗi! Tài khoản không đúng.");
    } else {
        alert("Lỗi! Mật khẩu không đúng.");
    }
    soLanNhap++;
} while (soLanNhap < 3);

if (useName !== "admin" && passWord !== "12345") {
    alert("Lỗi! Tài khoản đã bị khóa.");
} else {
    let choice;

    do {
        choice = prompt(`----MENU----
            1. Phân loại mã số sách (Số nguyên chẵn/lẻ).
            2. Thiết kế bản đồ kho sách (dạng lưới).
            3. Dự toán phí bảo trì sách theo năm.
            4. Tìm mã số sách may mắn.
            5. Thoát.`);

        switch (choice) {
            case "1": {
                let tongMaSach = 0;
                let soChan = 0;
                let soLe = 0;

                while (true) {
                    let idBook = Number(prompt("Nhập mã sách: "));
                    if (idBook === 0) {
                        break;
                    }
                    if (!Number.isInteger(idBook)) {
                        alert("Lỗi! vui lòng nhập lại mã sách.");
                        continue;
                    }
                    tongMaSach++;
                    if (idBook % 2 === 0) {
                        soChan++;
                    } else {
                        soLe++;
                    }
                }
                alert(`Tổng số lượng mã sách đã nhập: ${tongMaSach}
                    Tổng mã số chẵn (Sách khoa học): ${soChan}.
                    Tổng mã số lẻ (Sách nghệ thuật): ${soLe}`);
                break;
            }
            case "2": {
                let hang = Number(prompt("Nhập số hàng: "));
                let cot = Number(prompt("Nhập số cột: "));

                for (let i = 1; i <= hang; i++) {
                    for (let j = 1; j <= cot; j++) {
                        if (i === j) {
                            alert(`${i}-${j} Kệ ưu tiên`);
                        } else {
                            alert(`${i}-${j}`);
                        }
                    }
                }
                break;
            }
            case "3": {
                let book = Number(prompt("Nhập số lượng sách hiện có:"));
                let price = Number(prompt("Nhập phí bảo trì 1 cuốn (đ):"));
                let years = Number(prompt("Nhập số năm dự toán:"));
                let phi = price;
                let thongBao = "";

                for (let nam = 1; nam <= years; nam++) {
                    let sum = book * phi;
                    thongBao += `Năm ${nam}: Tổng chi phí bảo trì = ${sum}\n`;
                    phi = phi * 1.1;
                }

                alert(`Bảng phí bảo trì:\n${thongBao}`);
                break;
            }
            case "4": {
                let N = Number(prompt("Nhập N:"));
                let dem = 0;
                let ds = "";

                for (let i = 1; i <= N; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        ds += i + " ";
                        dem++;
                    }
                }
                alert(`Các mã số may mắn: ${ds}

                    Tổng cộng: ${dem}`);
                break;
            }
            case "5": {
                alert("Hệ thống đang đăng xuất...");
                break;
            }
            default: {
                alert("Vui lòng chọn từ 1 đến 5.");
            }
        }
    } while (choice !== "5");
}
