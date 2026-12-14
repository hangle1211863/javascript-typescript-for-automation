// Gọi điện: chưa ai nghe máy thì gọi lại, nhiều nhất 3 lần
const maxCalls = 3;
let callCount = 0;
let isAnswered = true;

while (callCount < maxCalls) {
  if (isAnswered === true) {
    console.log(`Đã có người nhận máy, dừng gọi`);
    break;
  } else {
    callCount++;
    console.log(`Gọi lần ${callCount}: không ai nghe máy`);
  }
}
console.log(`Dừng sau ${callCount} lần gọi`);
