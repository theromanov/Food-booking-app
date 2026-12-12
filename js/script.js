"use strict";

// Tabs

const tabs = document.querySelectorAll(".tabheader__item"),
  tabsContent = document.querySelectorAll(".tabcontent"),
  tabsParent = document.querySelector(".tabheader__items");

function hideTabsContent() {
  tabsContent.forEach((item, i) => {
    item.style.display = "none";
  });

  tabs.forEach((item, i) => {
    item.classList.remove("tabheader__item_active");
  });
}

function showTabsContent(i = 0) {
  tabsContent[i].style.display = "block";
  tabs[i].classList.add("tabheader__item_active");
}

hideTabsContent();
showTabsContent();

tabsParent.addEventListener("click", (event) => {
  if (event.target && event.target.classList.contains("tabheader__item")) {
    tabs.forEach((item, i) => {
      if (item === event.target) {
        hideTabsContent();
        showTabsContent(i);
      }
    });
  }
});

// Timer

const deadline = "2027-01-01";

function getTimeRemainingTime(endtime) {
  let days, hours, minutes, seconds;
  const t = Date.parse(endtime) - Date.parse(new Date());

  if (t <= 0) {
    days = 0;
    hours = 0;
    minutes = 0;
    seconds = 0;
  } else {
    ((days = Math.floor(t / (1000 * 60 * 60 * 24))),
      (hours = Math.floor((t / (1000 * 60 * 60)) % 24)),
      (minutes = Math.floor((t / (1000 * 60)) % 60)),
      (seconds = Math.floor((t / 1000) % 60)));
  }

  return {
    total: t,
    days: days,
    hours: hours,
    minutes: minutes,
    seconds: seconds,
  };
}

function getZero(num) {
  if (num >= 0 && num < 10) {
    return "0" + num;
  } else {
    return num;
  }
}

function setClock(endtime) {
  const days = document.querySelector("#days"),
    hours = document.querySelector("#hours"),
    minutes = document.querySelector("#minutes"),
    seconds = document.querySelector("#seconds"),
    updateClockInterval = setInterval(updateClock, 1000);

  updateClock();

  function updateClock() {
    const remainingTime = getTimeRemainingTime(endtime);

    days.innerHTML = getZero(remainingTime.days);
    hours.innerHTML = getZero(remainingTime.hours);
    minutes.innerHTML = getZero(remainingTime.minutes);
    seconds.innerHTML = getZero(remainingTime.seconds);

    if (remainingTime.total <= 0) {
      clearInterval(updateClockInterval);

      days.innerHTML = getZero(remaining.days);
      hours.innerHTML = getZero(remaining.hours);
      minutes.innerHTML = getZero(remaining.minutes);
      seconds.innerHTML = getZero(remaining.seconds);
    }
  }
}

getTimeRemainingTime(deadline);
setClock(deadline);

// Modal

const modalTriggers = document.querySelectorAll("[data-modal]"),
  modal = document.querySelector(".modal"),
  modalClose = document.querySelector("[data-close]"),
  modalIntervalId = setInterval(showModal, 5000);

function showModal() {
  modal.classList.toggle("show");
  document.documentElement.style.overflow = "hidden";
  clearInterval(modalIntervalId);
}

function closeModal() {
  modal.classList.toggle("show");
  document.documentElement.style.overflow = "";
}

function showModalByScroll() {
  if (
    window.pageYOffset + document.documentElement.clientHeight >=
    document.documentElement.scrollHeight
  ) {
    showModal();
  }
}

modalTriggers.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    showModal();
  });
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.code === "Escape" && modal.classList.contains("show")) {
    closeModal();
  }
});

window.addEventListener("scroll", showModalByScroll);
