document.addEventListener('DOMContentLoaded', async () => {
  const productId = window.location.pathname.split('/').pop(); // Get product ID from URL
  const reviewsList = document.getElementById('reviewsList');
  const reviewForm = document.getElementById('reviewForm');
  
  // Load reviews
  async function loadReviews() {
    try {
      const response = await fetch(`http://localhost:3000/api/reviews/${productId}`);
      const reviews = await response.json();
      
      reviewsList.innerHTML = reviews.map(review => `
        <div class="review">
          <h4>${review.userId.username}</h4>
          <div>Rating: ${'★'.repeat(review.rating)}</div>
          <p>${review.comment}</p>
          <small>${new Date(review.createdAt).toLocaleDateString()}</small>
        </div>
      `).join('');
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  }
  
  // Submit review
  reviewForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please sign in to leave a review');
      return;
    }
    
    const rating = document.getElementById('rating').value;
    const comment = document.getElementById('comment').value;
    
    try {
      const response = await fetch('http://localhost:3000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, rating, comment })
      });
      
      if (response.ok) {
        loadReviews();
        reviewForm.reset();
      } else {
        alert('Failed to submit review');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  });
  
  // Initial load
  loadReviews();
});