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
