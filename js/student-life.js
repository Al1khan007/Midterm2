// Image slider with buttons and arrow keys
const slides = document.querySelectorAll(".slide");
const slidePrev = document.querySelector("#slide-prev");
const slideNext = document.querySelector("#slide-next");
const slideCounter = document.querySelector("#slide-counter");

let currentSlide = 0;

function showSlide(index) {
	slides[currentSlide].classList.remove("active");
	currentSlide = (index + slides.length) % slides.length;
	slides[currentSlide].classList.add("active");
	slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
}

slidePrev.addEventListener("click", () => showSlide(currentSlide - 1));
slideNext.addEventListener("click", () => showSlide(currentSlide + 1));

document.addEventListener("keydown", (event) => {
	const isTyping = event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA";
	if (isTyping || document.body.classList.contains("no-scroll")) {
		return;
	}
	if (event.key === "ArrowLeft") {
		showSlide(currentSlide - 1);
	} else if (event.key === "ArrowRight") {
		showSlide(currentSlide + 1);
	}
});


// Countdown timer to the next event
const EVENT_DATE = new Date("2027-02-14T12:00:00");
const countdownTitle = document.querySelector("#countdown-title");
const cdDays = document.querySelector("#cd-days");
const cdHours = document.querySelector("#cd-hours");
const cdMinutes = document.querySelector("#cd-minutes");
const cdSeconds = document.querySelector("#cd-seconds");

function twoDigits(number) {
	return String(number).padStart(2, "0");
}

function updateCountdown() {
	const msLeft = EVENT_DATE - new Date();

	if (msLeft <= 0) {
		clearInterval(countdownTimer);
		countdownTitle.textContent = "The event has started — see you there!";
		cdDays.textContent = "00";
		cdHours.textContent = "00";
		cdMinutes.textContent = "00";
		cdSeconds.textContent = "00";
		return;
	}

	const days = Math.floor(msLeft / (1000 * 60 * 60 * 24));
	const hours = Math.floor(msLeft / (1000 * 60 * 60)) % 24;
	const minutes = Math.floor(msLeft / (1000 * 60)) % 60;
	const seconds = Math.floor(msLeft / 1000) % 60;

	cdDays.textContent = twoDigits(days);
	cdHours.textContent = twoDigits(hours);
	cdMinutes.textContent = twoDigits(minutes);
	cdSeconds.textContent = twoDigits(seconds);
}

const countdownTimer = setInterval(updateCountdown, 1000);
updateCountdown();
