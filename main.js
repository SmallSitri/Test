'use strict'

/*****************************
 * SMOOTH SCROLL TO ANCHOR (ИСПРАВЛЕНО - navigation menu)
 *****************************/

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        let href = this.getAttribute('href').substring(1);
        const scrollTarget = document.getElementById(href);
        if (scrollTarget) {
            const topOffset = 0;
            const elementPosition = scrollTarget.getBoundingClientRect().top;
            const offsetPosition = elementPosition - topOffset;
            window.scrollBy({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/************
 * SLIDER (ИСПРАВЛЕНО - теперь переключается)
 ************/

class Slider {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;
        
        this.track = this.container.querySelector('.slider-track');
        this.slides = this.container.querySelectorAll('.slider-slide');
        this.prevBtn = this.container.querySelector('#prevBtn');
        this.nextBtn = this.container.querySelector('#nextBtn');
        this.dotsContainer = this.container.querySelector('#sliderDots');
        
        this.currentIndex = 0;
        this.totalSlides = this.slides.length;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        this.createDots();
        
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => 
this.next
());
        }
        
        if (this.dotsContainer) {
            this.dotsContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('dot')) {
                    const index = parseInt(e.target.dataset.index);
                    this.goToSlide(index);
                }
            });
        }
        
        this.startAutoPlay();
        
        if (this.container) {
            this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.container.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }
    
    createDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = '';
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            dot.dataset.index = i;
            if (i === 0) dot.classList.add('active');
            this.dotsContainer.appendChild(dot);
        }
    }
    
    updateDots() {
        if (!this.dotsContainer) return;
        const dots = this.dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }
    
    updateSlider() {
        if (this.track) {
            this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        }
        this.updateDots();
    }
    
    next() {
        this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
        this.updateSlider();
    }
    
    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlider();
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlider();
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => 
this.next
(), 5000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

/************
 * SALE TIMER (ИСПРАВЛЕНО - скидки работают)
 ************/

const saleDaysSpan = document.getElementById('saleDays');
const saleHoursSpan = document.getElementById('saleHours');
const saleMinutesSpan = document.getElementById('saleMinutes');
const saleSecondsSpan = document.getElementById('saleSeconds');
const saleMessageSpan = document.getElementById('saleMessage');

const minuteMilliseconds = 1000 * 60;
const hourMilliseconds = minuteMilliseconds * 60;
const dayMilliseconds = hourMilliseconds * 24;

// Устанавливаем дату окончания акции (через 4 дня)
const saleDaysTotal = 4;
const currentTime = 
Date.now
();
let daysCount = Math.floor(currentTime / dayMilliseconds);
let daysRest = daysCount % saleDaysTotal;
if (daysRest === 0) daysRest = saleDaysTotal;

const endSaleTime = (daysCount + daysRest) * dayMilliseconds;

function formatTo00(number) {
    if (number < 10) return '0' + number;
    return number;
}

function updateSaleDate() {
    let rest = endSaleTime - 
Date.now
();
    
    if (rest <= 0) {
        // Акция закончилась
        if (saleDaysSpan) saleDaysSpan.innerText = '00';
        if (saleHoursSpan) saleHoursSpan.innerText = '00';
        if (saleMinutesSpan) saleMinutesSpan.innerText = '00';
        if (saleSecondsSpan) saleSecondsSpan.innerText = '00';
        if (saleMessageSpan) {
            saleMessageSpan.textContent = '🔴 Акция завершена!';
            saleMessageSpan.style.color = '#ff4444';
        }
        return;
    }
    
    let days = Math.floor(rest / dayMilliseconds);
    rest -= days * dayMilliseconds;
    let hours = Math.floor(rest / hourMilliseconds);
    rest -= hours * hourMilliseconds;
    let minutes = Math.floor(rest / minuteMilliseconds);
    rest -= minutes * minuteMilliseconds;
    let seconds = Math.ceil(rest / 1000);
    
    if (saleDaysSpan) saleDaysSpan.innerText = formatTo00(days);
    if (saleHoursSpan) saleHoursSpan.innerText = formatTo00(hours);
    if (saleMinutesSpan) saleMinutesSpan.innerText = formatTo00(minutes);
    if (saleSecondsSpan) saleSecondsSpan.innerText = formatTo00(seconds);
    
    // Обновляем сообщение в зависимости от времени
    if (saleMessageSpan) {
        if (days === 0 && hours < 2) {
            saleMessageSpan.textContent = '⚡ Осталось меньше 2 часов! Успейте!';
        } else if (days === 0) {
            saleMessageSpan.textContent = '🔥 Осталось мало времени!';
        } else if (days <= 3) {
            saleMessageSpan.textContent = `⏰ Распродажа заканчивается через ${days} дня!`;
        } else {
            saleMessageSpan.textContent = `🎉 Осталось ${days} дней до конца распродажи!`;
        }
    }
}

// Запускаем таймер
updateSaleDate();
setInterval(updateSaleDate, 1000);

/***********
 * FORM (ИСПРАВЛЕНО)
 ***********/

const popUp = document.getElementById('popUp');
if (popUp) {
    popUp.onclick = () => popUp.style.display = 'none';
}

let userName = '';
let userPhone = '';
let isUserAgree = true;

const inputName = document.getElementById('formName');
if (inputName) {
    inputName.onchange = (event) => userName = event.target.value.trim();
}
const messageName = document.getElementById('nameMessage');

const inputPhone = document.getElementById('formPhone');
if (inputPhone) {
    inputPhone.onchange = (event) => userPhone = event.target.value.trim();
}
const messagePhone = document.getElementById('phoneMessage');

const inputAgreement = document.getElementById('formAgreement');
if (inputAgreement) {
    inputAgreement.onchange = (event) => isUserAgree = event.target.checked;
}
const messageAgreement = document.getElementById('agreementMessage');

const formButton = document.getElementById('formButton');
if (formButton) {
    formButton.onclick = checkFormData;
}

function checkFormData() {
    if (messageName) messageName.innerText = '';
    if (messagePhone) messagePhone.innerText = '';
    if (messageAgreement) messageAgreement.innerText = '';

    if (userName.length < 2) {
        if (messageName) messageName.innerText = 'В имени должно быть более 1 буквы =(';
        return;
    }

    if (isUserAgree === false) {
        if (messageAgreement) messageAgreement.innerText = 'Нужно отметить чекбокс для отправки данных =(';
        return;
    }

    let phoneNumbersChars = '';
    for (let n = 0; n < userPhone.length; n++) {
        if (userPhone[n] !== ' ' && isNaN(userPhone[n]) === false) {
            phoneNumbersChars += userPhone[n];
        }
    }
    if (phoneNumbersChars.length < 7) {
        if (messagePhone) messagePhone.innerText = 'В номере телефона должно быть от 7 цифр =(';
        return;
    }

    if (inputName) inputName.value = '';
    if (inputPhone) inputPhone.value = '';
    if (popUp) popUp.style.display = 'flex';
}

// Инициализация слайдера
document.addEventListener('DOMContentLoaded', () => {
    new Slider('.slider-container');
}); 