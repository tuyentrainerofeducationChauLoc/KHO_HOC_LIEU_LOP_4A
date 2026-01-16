// 1. CẤU HÌNH DANH SÁCH MÔN HỌC
// (Lưu ý: 'id' phải trùng khít với tên thư mục anh đã tạo)
const SUBJECTS = [
    { id: 'Toan', name: 'Toán' },
    { id: 'Tieng_Viet', name: 'Tiếng Việt' },
    { id: 'Tieng_Anh', name: 'Tiếng Anh' },
    { id: 'Khoa_hoc', name: 'Khoa học' },
    { id: 'Lich_su_dia_li', name: 'Lịch sử - Địa lí' },
    { id: 'Cong_nghe', name: 'Công nghệ' },
    { id: 'Dao_duc', name: 'Đạo đức' },
    { id: 'Hoat_dong_trai_nghiem', name: 'HĐ Trải nghiệm' }
];

// 2. TỰ ĐỘNG SINH DỮ LIỆU 35 TUẦN
let DATA = [];

SUBJECTS.forEach(mon => {
    for (let i = 1; i <= 35; i++) {
        DATA.push({
            ten: `${mon.name} - Tuần ${i}`,      // Tên hiển thị (VD: Toán - Tuần 1)
            folder: mon.id,                      // Tên thư mục để lọc
            link: `${mon.id}/Tuan_${i}.html`     // Đường link (VD: Toan/Tuan_1.html)
        });
    }
});

// 3. CODE XỬ LÝ HIỂN THỊ
const grid = document.getElementById("grid-result");

function render(list) {
    grid.innerHTML = "";
    if(list.length === 0) {
        grid.innerHTML = "<p style='color:#999; grid-column:1/-1; text-align:center'>Không tìm thấy bài tập nào.</p>";
        return;
    }

    list.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <span class="badge bg-${item.folder}">${formatName(item.folder)}</span>
            <h3>${item.ten}</h3>
            <a href="${item.link}" target="_blank" class="btn-open">LÀM BÀI ➜</a>
        `;
        grid.appendChild(card);
    });
}

function filterBySubject(folderName) {
    // --- ĐOẠN NÀY ĐÃ ĐƯỢC NÂNG CẤP ĐỂ AN TOÀN HƠN ---
    // Chỉ đổi màu menu khi có người click thật sự
    if (typeof event !== 'undefined' && event) {
        document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
        const activeLi = event.target.closest('li');
        if (activeLi) activeLi.classList.add("active");
    }
    // ------------------------------------------------

    if (folderName === 'all') {
        render(DATA);
    } else {
        const filtered = DATA.filter(item => item.folder === folderName);
        render(filtered);
    }
}

function searchData() {
    const keyword = document.getElementById("search-box").value.toLowerCase();
    const filtered = DATA.filter(item => item.ten.toLowerCase().includes(keyword));
    render(filtered);
}

function formatName(str) {
    const sub = SUBJECTS.find(s => s.id === str);
    return sub ? sub.name : str;
}

// Mặc định hiển thị Toán trước
filterBySubject('Toan');
