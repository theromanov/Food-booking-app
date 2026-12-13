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

// Cards

class NewCard {
  constructor(src, alt, title, descr, price, parentSelector) {
    this.src = src;
    this.alt = alt;
    this.title = title;
    this.descr = descr;
    this.currencyRate = 48;
    this.price = price;
    this.parent = document.querySelector(parentSelector);
    this.convertToUAH();
  }

  convertToUAH() {
    return (this.price = this.price * this.currencyRate);
  }

  render() {
    const element = document.createElement("div");
    element.innerHTML = `
        <div class="menu__item">
            <img src=${this.src} alt=${this.alt}>
            <h3 class="menu__item-subtitle">${this.title}</h3>
            <div class="menu__item-descr">${this.descr}</div>
            <div class="menu__item-divider"></div>
            <div class="menu__item-price">
                <div class="menu__item-cost">Price:</div>
                <div class="menu__item-total"><span>${this.price}</span> UAH/day</div>
            </div>
        </div>
      `;

    this.parent.append(element);
  }
}

new NewCard(
  "img/tabs/vegy.jpg",
  "vegy",
  '"Fitness" Menu',
  'The "Fitness" menu is a new approach to cooking: more fresh vegetables and fruits. A product for active and healthy people. This is a completely new product with an optimal price and high quality!',
  9,
  ".menu .container",
).render();

new NewCard(
  "img/tabs/elite.jpg",
  "elite",
  '"Premium" Menu',
  'In the "Premium" menu, we use not only beautiful packaging design, but also high-quality preparation of dishes. Red fish, seafood, fruits - a restaurant menu without going to a restaurant!',
  7,
  ".menu .container",
).render();

new NewCard(
  "img/tabs/post.jpg",
  "post",
  '"Lean" Menu',
  'The "Lean" menu is a careful selection of ingredients: no animal products at all, milk made from almonds, oats, coconut, or buckwheat, and the right amount of protein thanks to tofu and imported vegetarian steaks.',
  8,
  ".menu .container",
).render();
