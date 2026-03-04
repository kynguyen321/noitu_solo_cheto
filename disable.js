clearInterval();

// 2. Đóng socket nếu đã được mở
if (typeof socket !== "undefined" && socket) {
    try {
        socket.close();
    } catch (e) {}
}

// 3. Vô hiệu hóa các hàm chính bằng cách ghi đè
startGame = function () {};
startTimer = function () {};
restartTimer = function () {};
bindWord = function () {};
formatSecond = function () {};
editName = function () {};
startOrEditName = function () {};
removeHtmlTags = function () {};
titleCase = function () {};