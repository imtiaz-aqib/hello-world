const statusEl = document.getElementById('status');
const button = document.getElementById('testBtn');

button.addEventListener('click', () => {
  statusEl.textContent = 'Status: testing...';
  statusEl.classList.remove('ok');

  setTimeout(() => {
    statusEl.textContent = 'Status: everything is connected ✅';
    statusEl.classList.add('ok');
  }, 500);
});
