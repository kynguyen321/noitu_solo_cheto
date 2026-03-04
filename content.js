// Chèn disable.js ngay lập tức
const d = document.createElement('script');
d.src = chrome.runtime.getURL('disable.js');
d.onload = () => {
  // Sau khi disable.js chạy, chờ 5s rồi chèn auto.js
  setTimeout(() => {
    const a = document.createElement('script');
    a.src = chrome.runtime.getURL('auto.js');
    document.documentElement.appendChild(a);
  }, 5000);
};
document.documentElement.appendChild(d);