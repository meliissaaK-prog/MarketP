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

// карточки ховер
document.querySelectorAll('.catalog-pictures1').forEach(item => {
    item.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

// размеры закрашиваются
document.querySelectorAll('.sizes div').forEach(size => {
    size.addEventListener('click', function() {
        document.querySelectorAll('.sizes div').forEach(s => {
            s.style.backgroundColor = '';
            s.style.color = '';
        });
        
        this.style.backgroundColor = '#000';
        this.style.color = '#fff';
    });
});
// галлерея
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
    const reviewForm = document.getElementById('reviewForm');
    const reviewsList = document.getElementById('reviewsList');

    loadReviews();

    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const rating = document.getElementById('rating').value;
        const comment = document.getElementById('comment').value;
    
        fetch('http://localhost:3000/api/reviews', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ rating, comment }),
        })
        .then(response => response.json())
        .then(review => {
            addReviewToPage(review);

            reviewForm.reset();
        })
        .catch(error => {
            console.error('Error submitting review:', error);
            alert('Error submitting review. Please try again.');
        });
    });

    function loadReviews() {
        fetch('http://localhost:3000/api/reviews')
            .then(response => response.json())
            .then(reviews => {
                reviewsList.innerHTML = '';
                reviews.forEach(review => {
                    addReviewToPage(review);
                });
            })
            .catch(error => {
                console.error('Error loading reviews:', error);
            });
    }

    function addReviewToPage(review) {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review';
        reviewElement.innerHTML = `
            <div class="review-header">
                <span class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
                <span class="review-date">${new Date(review.created_at).toLocaleDateString()}</span>
            </div>
            <div class="review-comment">${review.comment}</div>
        `;
        reviewsList.prepend(reviewElement); 
    }
});