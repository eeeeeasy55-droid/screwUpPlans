document.querySelector('.sec30').addEventListener('click', () => {
  window.location.href='./main_30.html';
});
document.querySelector('.sec60').addEventListener('click', () => {
  window.location.href='./main.html';
});
document.querySelector('.sec120').addEventListener('click', () => {
  window.location.href='./main_120.html';
});
document.querySelector('.ex').addEventListener('click', () => {
  document.querySelector('.exSec').style.display = 'flex';
})
document.querySelector('.exClose').addEventListener('click', () => {
  document.querySelector('.exSec').style.display = 'none';
})
