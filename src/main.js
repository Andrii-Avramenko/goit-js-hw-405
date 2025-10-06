import { success, error, defaultModules } from "@pnotify/core/dist/PNotify.js";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/brightTheme.css";
import * as PNotifyMobile from "@pnotify/mobile/dist/PNotifyMobile.js";

defaultModules.set(PNotifyMobile, {});

const keys = ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"];
let currentKeyIndex = Math.floor(Math.random() * keys.length);

const currentKeySpan = document.querySelector("#key");
currentKeySpan.innerText = keys[currentKeyIndex];

function updateKey() {
  if (currentKeyIndex < keys.length - 1) {
    currentKeyIndex += 1;
  } else {
    currentKeyIndex = 0;
  }
  currentKeySpan.innerText = keys[currentKeyIndex];
}

window.addEventListener("keydown", (e) => {
  if (e.key === keys[currentKeyIndex]) {
    success({
      title: "Була натиснута правильна клавіша!",
      delay: 400,
    });
    updateKey();
    return;
  }
  error({
    title: "Була натиснута неправильна клавіша!",
    delay: 400,
  });
});

// Task 2

import Chart from "chart.js/auto";

const chartData = {
  labels: [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
  ],
  datasets: [
    {
      label: "Продажі за останній місяць",
      data: [
        150, 220, 180, 200, 250, 300, 280, 350, 400, 380, 420, 450, 500, 550,
        600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200,
        1250, 1300, 1350,
      ],
      backgroundColor: "#2196f3",
      borderColor: "#2196f3",
      borderWidth: 1,
    },
  ],
};

const salesChart = new Chart(
  document.querySelector("#sales-chart"), {
  type: "line",
  data: chartData
});
