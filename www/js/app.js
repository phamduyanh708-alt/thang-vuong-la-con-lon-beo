const phrases = [
    "Thằng Vượng là con lợn béo đích thực! 🐷",
    "Chân lý vũ trụ: Vượng cực béo và ăn rất nhiều! 🍔",
    "Hệ thống Deephack xác nhận: Vượng nặng 3 tạ! 🚨",
    "Admin Duy Anh đã kiểm chứng: Vượng là chúa lợn! 👑",
    "Cảnh báo: Lợn béo mang tên Vượng đang xuất hiện! ⚠️",
    "Không thể chối cãi: Thằng Vượng đích thị là lợn béo! 🔥"
];

let currentIndex = 0;
const textEl = document.getElementById('dynamic-text');

function changeText() {
    textEl.style.opacity = 0;
    setTimeout(() => {
        textEl.innerText = phrases[currentIndex];
        textEl.style.opacity = 1;
        currentIndex = (currentIndex + 1) % phrases.length;
    }, 300);
}

// Thêm style chuyển đổi mượt
textEl.style.transition = "opacity 0.3s ease";

setInterval(changeText, 2200);
changeText();
