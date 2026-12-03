"use strict";

// Keep product data in one place.
const products = [
  {
    "id": 1,
    "title": "Наушники Wave",
    "category": "audio",
    "price": 4990,
    "isAvailable": true,
    "image": "headphones.svg"
  },
  {
    "id": 2,
    "title": "Колонка Pulse",
    "category": "audio",
    "price": 3490,
    "isAvailable": true,
    "image": "speaker.svg"
  },
  {
    "id": 3,
    "title": "Микрофон Voice",
    "category": "audio",
    "price": 5990,
    "isAvailable": false,
    "image": "microphone.svg"
  },
  {
    "id": 4,
    "title": "Клавиатура Type",
    "category": "accessories",
    "price": 4290,
    "isAvailable": true,
    "image": "keyboard.svg"
  },
  {
    "id": 5,
    "title": "Мышь Click",
    "category": "accessories",
    "price": 1990,
    "isAvailable": true,
    "image": "mouse.svg"
  },
  {
    "id": 6,
    "title": "Коврик Desk",
    "category": "accessories",
    "price": 1290,
    "isAvailable": true,
    "image": "mat.svg"
  },
  {
    "id": 7,
    "title": "Лампа Light",
    "category": "home",
    "price": 2990,
    "isAvailable": true,
    "image": "lamp.svg"
  },
  {
    "id": 8,
    "title": "Часы Time",
    "category": "home",
    "price": 2490,
    "isAvailable": false,
    "image": "clock.svg"
  },
  {
    "id": 9,
    "title": "Зарядка Power",
    "category": "accessories",
    "price": 1790,
    "isAvailable": true,
    "image": "charger.svg"
  },
  {
    "id": 10,
    "title": "Увлажнитель Air",
    "category": "home",
    "price": 3990,
    "isAvailable": true,
    "image": "air.svg"
  }
];

const categoryNames = {
  "audio": "Аудио",
  "accessories": "Аксессуары",
  "home": "Для дома"
};
