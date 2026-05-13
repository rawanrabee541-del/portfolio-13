// 1. منيو الموبايل
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('nav-open');
});

// 2. عداد العرض
function countdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7); // العرض لمدة 7 أيام
    
    setInterval(() => {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('countdown').innerHTML = 
            `<span>${days} يوم</span> <span>${hours} ساعة</span> <span>${minutes} دقيقة</span>`;
    }, 1000);
}
countdown();

// 3. قبل وبعد Slider
const slider = document.getElementById('comparison-slider');
const afterImg = document.querySelector('.after-img');

slider.addEventListener('input', (e) => {
    afterImg.style.clipPath = `polygon(${e.target.value}% 0, 100% 0, 100% 100%, ${e.target.value}% 100%)`;
});

// 4. حاسبة الابتسامة
let teethCount = 8;
const teethCountEl = document.getElementById('teeth-count');
const materialType = document.getElementById('material-type');
const totalPrice = document.getElementById('total-price');

function updatePrice() {
    const price = teethCount * materialType.value;
    totalPrice.textContent = price.toLocaleString() + ' جنيه';
}

document.getElementById('plus-teeth').addEventListener('click', () => {
    if (teethCount < 16) {
        teethCount++;
        teethCountEl.textContent = teethCount;
        updatePrice();
    }
});

document.getElementById('minus-teeth').addEventListener('click', () => {
    if (teethCount > 1) {
        teethCount--;
        teethCountEl.textContent = teethCount;
        updatePrice();
    }
});

materialType.addEventListener('change', updatePrice);
updatePrice();

// 5. تقييمات العملاء
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');

document.getElementById('next-testimonial').addEventListener('click', () => {
    testimonials[currentTestimonial].classList.remove('active');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    testimonials[currentTestimonial].classList.add('active');
});

document.getElementById('prev-testimonial').addEventListener('click', () => {
    testimonials[currentTestimonial].classList.remove('active');
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    testimonials[currentTestimonial].classList.add('active');
});

// 6. فورم الحجز
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input, select');
    let msg = 'مرحبا، أريد حجز موعد%0A';
    msg += `الاسم: ${inputs[0].value}%0A`;
    msg += `الموبايل: ${inputs[1].value}%0A`;
    msg += `الخدمة: ${inputs[2].value}%0A`;
    msg += `التاريخ: ${inputs[3].value}`;
    
    window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
});

// 7. الشات بوت
const chatToggle = document.getElementById('chat-toggle');
const chatBox = document.getElementById('chat-box');
const closeChat = document.getElementById('close-chat');
const chatBody = document.getElementById('chat-body');

chatToggle.addEventListener('click', () => chatBox.classList.toggle('open'));
closeChat.addEventListener('click', () => chatBox.classList.remove('open'));

document.querySelectorAll('.quick-q').forEach(btn => {
    btn.addEventListener('click', () => {
        const q = btn.textContent;
        const a = btn.dataset.a;
        
        chatBody.innerHTML += `<div class="user-msg">${q}</div>`;
        setTimeout(() => {
            chatBody.innerHTML += `<div class="bot-msg">${a}</div>`;
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 500);
    });
});