//    document.addEventListener('DOMContentLoaded', function() {
//             const slider = document.querySelector('.slider');
//             const slides = document.querySelectorAll('.slide');
//             const indicators = document.querySelectorAll('.indicator');
//             const arrowLeft = document.querySelector('.arrow-left');
//             const arrowRight = document.querySelector('.arrow-right');
            
//             let currentSlide = 0;
//             const slideCount = slides.length;
            
//             // Function to update slider position
//             function goToSlide(index) {
//                 if (index < 0) {
//                     index = slideCount - 1;
//                 } else if (index >= slideCount) {
//                     index = 0;
//                 }
                
//                 slider.style.transform = `translateX(-${index * 25}%)`;
//                 currentSlide = index;
                
//                 // Update indicators
//                 indicators.forEach((indicator, i) => {
//                     indicator.classList.toggle('active', i === currentSlide);
//                 });
//             }
            
//             // Next slide function
//             function nextSlide() {
//                 goToSlide(currentSlide + 1);
//             }
            
//             // Set up automatic sliding
//             let slideInterval = setInterval(nextSlide, 5000);
            
//             // Reset interval when user interacts with slider
//             function resetInterval() {
//                 clearInterval(slideInterval);
//                 slideInterval = setInterval(nextSlide, 5000);
//             }
            
//             // Event listeners for arrows
//             arrowLeft.addEventListener('click', function() {
//                 goToSlide(currentSlide - 1);
//                 resetInterval();
//             });
            
//             arrowRight.addEventListener('click', function() {
//                 goToSlide(currentSlide + 1);
//                 resetInterval();
//             });
            
//             // Event listeners for indicators
//             indicators.forEach((indicator, index) => {
//                 indicator.addEventListener('click', function() {
//                     goToSlide(index);
//                     resetInterval();
//                 });
//             });
            
//             // Keyboard navigation
//             document.addEventListener('keydown', function(e) {
//                 if (e.key === 'ArrowLeft') {
//                     goToSlide(currentSlide - 1);
//                     resetInterval();
//                 } else if (e.key === 'ArrowRight') {
//                     goToSlide(currentSlide + 1);
//                     resetInterval();
//                 }
//             });
            
//             // Touch swipe support for mobile devices
//             let touchStartX = 0;
//             let touchEndX = 0;
            
//             slider.addEventListener('touchstart', function(e) {
//                 touchStartX = e.changedTouches[0].screenX;
//             });
            
//             slider.addEventListener('touchend', function(e) {
//                 touchEndX = e.changedTouches[0].screenX;
//                 handleSwipe();
//                 resetInterval();
//             });
            
//             function handleSwipe() {
//                 if (touchEndX < touchStartX - 50) {
//                     // Swipe left - next slide
//                     goToSlide(currentSlide + 1);
//                 } else if (touchEndX > touchStartX + 50) {
//                     // Swipe right - previous slide
//                     goToSlide(currentSlide - 1);
//                 }
//             }
//         });