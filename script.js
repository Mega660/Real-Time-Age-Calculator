const dobInput = document.getElementById('dob');
const yearsEl = document.getElementById('years');
const monthsEl = document.getElementById('months');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let timer;

dobInput.addEventListener('change', () => {
    if (timer) clearInterval(timer); 
    const dobValue = new Date(dobInput.value);
    if (!dobValue || dobValue > new Date()) {
        alert("Please enter a valid past date!");
        return;
    }

    timer = setInterval(() => updateAge(dobValue), 1000);
});

function updateAge(dob) {
    const now = new Date();

    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();
    let hours = now.getHours() - dob.getHours();
    let minutes = now.getMinutes() - dob.getMinutes();
    let seconds = now.getSeconds() - dob.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }

    if (minutes < 0) {
        minutes += 60;
        hours--;
    }

    if (hours < 0) {
        hours += 24;
        days--;
    }

    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }

    if (months < 0) {
        months += 12;
        years--;
    }

    yearsEl.innerText = years;
    monthsEl.innerText = months;
    daysEl.innerText = days;
    hoursEl.innerText = hours;
    minutesEl.innerText = minutes;
    secondsEl.innerText = seconds;
}