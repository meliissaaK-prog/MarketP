
document.querySelector('.notify-btn').addEventListener('click', function() {
    this.textContent = 'Спасибо! Мы вас уведомим';
    this.style.backgroundColor = '#27ae60';
    setTimeout(() => {
        this.textContent = 'Уведомить меня';
        this.style.backgroundColor = '#2c3e50';
    }, 5000);
});
