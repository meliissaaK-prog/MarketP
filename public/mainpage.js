// 1. кнопочки ховер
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

// 2. навигац
        const navbar = document.querySelector('.navbar');
        navbar.style.opacity = '0';
        navbar.style.transform = 'translateY(-20px)';
        navbar.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            navbar.style.opacity = '1';
            navbar.style.transform = 'translateY(0)';
        }, 100);

// 3.карточки тень
const productCards = document.querySelectorAll('.cartochka1');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
            
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

// 4. обратный отсчет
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
// 5. сообщения когда вводишь эмейл
document.addEventListener('DOMContentLoaded', function() {
    const subscribeBtn = document.querySelector('.last-button button');
    const emailInput = document.querySelector('.input input');
    const subscriptionBlock = document.querySelector('.seven-page'); 
    
    subscribeBtn.addEventListener('click', function(e) {
        e.preventDefault(); 
        
        if(emailInput.value.trim() === '') {
            showMessage('Please enter your email address', 'error');
            return;
        }
        
        if(!isValidEmail(emailInput.value)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        showMessage('Thank you for subscribing! You will receive our newsletter soon.', 'success');
        
        emailInput.value = '';
    });
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showMessage(text, type) {
        const oldMessage = document.querySelector('.subscription-message');
        if(oldMessage) {
            oldMessage.remove();
        }
        
        const message = document.createElement('div');
        message.className = `subscription-message ${type}`;
        message.textContent = text;
        

        Object.assign(message.style, {
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '15px 25px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            animation: 'fadeIn 0.5s ease-out',
            zIndex: '1000',
            backgroundColor: type === 'success' ? '#4CAF50' : '#F44336'
        });

        document.body.appendChild(message); 
        
        setTimeout(() => {
            message.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => message.remove(), 500);
        }, 5000);
    }

    if (!document.querySelector('#subscription-styles')) {
        const style = document.createElement('style');
        style.id = 'subscription-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
            @keyframes fadeOut {
                from { opacity: 1; transform: translateX(-50%) translateY(0); }
                to { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            }
        `;
        document.head.appendChild(style);
    }
});

// 6. галлерея
document.addEventListener('DOMContentLoaded', function() {
    const instagramImages = document.querySelectorAll('.five-page .line-img img');
    const galleryImages = [
        'gallery/first.png',
        'gallery/big3.png',
        'gallery/3.png',
        'gallery/image.png',
        'gallery/6.png',
        'gallery/big2.png'
    ];

    const gallery = document.createElement('div');
    gallery.className = 'modal-gallery';
    gallery.style.display = 'none';
    gallery.style.position = 'fixed';
    gallery.style.top = '0';
    gallery.style.left = '0';
    gallery.style.width = '100%';
    gallery.style.height = '100%';
    gallery.style.backgroundColor = 'rgba(223, 206, 192, 0.64)';
    gallery.style.zIndex = '1000';
    gallery.style.justifyContent = 'center';
    gallery.style.alignItems = 'center';
    gallery.style.flexDirection = 'column';
    gallery.style.cursor = 'pointer';
    
    const galleryImg = document.createElement('img');
    galleryImg.style.maxWidth = '100%';
    galleryImg.style.maxHeight = '100%';
    galleryImg.style.objectFit = 'contain';

    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '20px';
    closeBtn.style.right = '30px';
    closeBtn.style.color = 'white';
    closeBtn.style.fontSize = '40px';
    closeBtn.style.fontWeight = 'bold';
    closeBtn.style.cursor = 'pointer';
    
    const navBtn = document.createElement('div');
    navBtn.innerHTML = '&#10094;'; // Значок "<"
    navBtn.style.position = 'absolute';
    navBtn.style.left = '30px';
    navBtn.style.color = 'brown';
    navBtn.style.fontSize = '60px';
    navBtn.style.fontWeight = 'bold';
    navBtn.style.cursor = 'pointer';
    navBtn.style.userSelect = 'none';

    const navnextBtn = document.createElement('div');
    navnextBtn.innerHTML = '&#10095;'; // Значок ">"
    navnextBtn.style.position = 'absolute';
    navnextBtn.style.right = '30px';
    navnextBtn.style.color = 'brown';
    navnextBtn.style.fontSize = '60px';
    navnextBtn.style.fontWeight = 'bold';
    navnextBtn.style.cursor = 'pointer';
    navnextBtn.style.userSelect = 'none';
    
    gallery.appendChild(closeBtn);
    gallery.appendChild(navBtn);
    gallery.appendChild(navnextBtn);
    gallery.appendChild(galleryImg);
    
    document.body.appendChild(gallery);
    
    let currentImageIndex = 0;
    
    function openGallery(index) {
        currentImageIndex = index;
        galleryImg.src = galleryImages[index];
        gallery.style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
    }
    
    function closeGallery() {
        gallery.style.display = 'none'; 
        document.body.style.overflow = '';
    }
    
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        galleryImg.src = galleryImages[currentImageIndex];
    }
    
    function showLastImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        galleryImg.src = galleryImages[currentImageIndex];
    }
    
    instagramImages.forEach((img, index) => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => openGallery(index));
    });
    
    closeBtn.addEventListener('click', closeGallery);
    
    navBtn.addEventListener('click', (e) => {
        e.stopPropagation(); 
        showLastImage();
    });
    
    navnextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });
    
    gallery.addEventListener('click', (e) => {
        if (e.target === gallery) {
            closeGallery();
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const authModal = document.getElementById('authModal');
    const authForm = document.getElementById('authForm');
    const authMessage = document.getElementById('authMessage');
    const closeBtn = document.querySelector('.close');
    const signInLink = document.querySelector('.nav-links a[href="#"]');
    const signUpBtn = document.querySelector('.nav-button');
    
    const navAuthSection = document.querySelector('.nav-links');
    const welcomeElement = document.createElement('div');
    welcomeElement.className = 'welcome-message';
    
    function showAuthModal() {
        authModal.style.display = 'block';
    }
    
    function hideAuthModal() {
        authModal.style.display = 'none';
        authMessage.textContent = '';
        authForm.reset();
    }
    
    signInLink.addEventListener('click', function(e) {
        e.preventDefault();
        showAuthModal();
    });
    
    signUpBtn.addEventListener('click', showAuthModal);
    closeBtn.addEventListener('click', hideAuthModal);
    
    window.addEventListener('click', function(e) {
        if (e.target === authModal) {
            hideAuthModal();
        }
    });
    
    authForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Определяем, это регистрация или вход (по наличию email)
        const isRegistration = email.trim() !== '';
        
        const endpoint = isRegistration ? '/api/register' : '/api/login';
        const data = isRegistration ? 
            { username, email, password } : 
            { username, password };
        
        fetch(`http://localhost:3000${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                authMessage.textContent = data.error;
                authMessage.style.color = 'red';
            } else {
                authMessage.textContent = isRegistration ? 
                    'Регистрация успешна! Вы вошли в систему.' : 
                    'Вход выполнен успешно!';
                authMessage.style.color = 'green';

                localStorage.setItem('currentUser', JSON.stringify(
                    isRegistration ? 
                    { id: data.userId, username, email } : 
                    data.user
                ));
                
                updateAuthUI();
                
                setTimeout(hideAuthModal, 2000);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            authMessage.textContent = 'Произошла ошибка. Попробуйте позже.';
            authMessage.style.color = 'red';
        });
    });
    
    function updateAuthUI() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        
        if (currentUser) {
            signInLink.style.display = 'none';
            signUpBtn.style.display = 'none';
            
            welcomeElement.innerHTML = `
                <span>Привет, ${currentUser.username}!</span>
                <button id="logoutBtn">Выйти</button>
            `;
            
            if (!document.querySelector('.welcome-message')) {
                navAuthSection.appendChild(welcomeElement);
            }
            
            document.getElementById('logoutBtn').addEventListener('click', logout);
        } else {
            signInLink.style.display = 'block';
            signUpBtn.style.display = 'block';
            
            if (document.querySelector('.welcome-message')) {
                navAuthSection.removeChild(welcomeElement);
            }
        }
    }
    
    function logout() {
        localStorage.removeItem('currentUser');
        updateAuthUI();
    }
    
    updateAuthUI();
});