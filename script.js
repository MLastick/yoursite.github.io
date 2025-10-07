// script.js

// 1. Добавляем элементы в список с помощью JavaScript
const languages = ["Python", "C++", "JavaScript", "C#"];
const list = document.getElementById('languages-list');

languages.forEach(lang => {
    const listItem = document.createElement('li');
    listItem.textContent = lang;
    list.appendChild(listItem);
});

// 2. Добавляем интерактивность: изменение цвета фона
const button = document.getElementById('colorButton');
const body = document.body;

const colors = ['#f4f4f9', '#ffebee', '#e8f5e9', '#fff3e0']; // Несколько вариантов цвета

button.addEventListener('click', function() {
    // Выбираем случайный цвет из массива
    const randomIndex = Math.floor(Math.random() * colors.length);
    const newColor = colors[randomIndex];
    
    // Меняем цвет фона
    body.style.backgroundColor = newColor;
    
    console.log(`Фон изменен на цвет: ${newColor}`);
});