// кнопки"+" и "-"
const plusBtn = document.querySelector('.plus');
const minusBtn = document.querySelector('.minus');
const quantitySpan = document.querySelector('.buttons-product span');

plusBtn.addEventListener('click', function() {
    let quantity = parseInt(quantitySpan.textContent);
    quantitySpan.textContent = quantity + 1; 
});

minusBtn.addEventListener('click', function() {
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 1) { 
        quantitySpan.textContent = quantity - 1; 
    }
});

// добавление в корзину
const addToCartBtn = document.querySelector('.add');
addToCartBtn.addEventListener('click', function() {
        this.classList.add('shake');
            this.textContent = 'Added!';
                
            setTimeout(() => {
                this.classList.remove('shake');
                this.textContent = 'Add to cart';
            }, 3000);
        });

// Реальный обратный отсчет
    const countdown = function() {
        const daysElement = document.querySelector('.days button');
        const hoursElement = document.querySelector('.hours button');
        const minutesElement = document.querySelector('.minutes button');
        const secondsElement = document.querySelector('.seconds button');
        
        let days = 2;
        let hours = 6;
        let minutes = 5;
        let seconds = 30;
        
        const interval = setInterval(() => {
            seconds--;
            
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    if (hours < 0) {
                        hours = 23;
                        days--;
                        
                        if (days < 0) {
                            clearInterval(interval);
                            return;
                        }
                    }
                }
            }
            
            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        }, 1000);
    };
    
    countdown();

// 1. баттонс ховер
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px)';
        button.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        button.style.transition = 'all 0.3s ease';
    });
        
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0px 20px 35px 0px rgba(0,0,0,0.15)';
        });
    });

