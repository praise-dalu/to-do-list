const apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key

document.getElementById('search-btn').addEventListener('click', () => {
    const city = document.getElementById('city-input').value;
    if (city) {
        fetchWeather(city);
    } else {
        alert('Please enter a city name.');
    }
});

function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(data => displayWeather(data))
        .catch(error => alert(error.message));
}

function displayWeather(data) {
    const weatherResult = document.getElementById('weather-result');
    weatherResult.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
}

let display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        // Replace ^ with ** for exponentiation
        display.value = eval(display.value.replace('^', '**'));
    } catch (error) {
        display.value = 'Error';
    }
}

document.addEventListener('DOMContentLoaded', loadTasks);

document.getElementById('add-btn').addEventListener('click', addTask);
document.getElementById('clear-btn').addEventListener('click', clearAllTasks);

function addTask() {
    const input = document.getElementById('todo-input');
    const task = input.value.trim();

    if (task) {
        const tasks = getTasksFromStorage();
        tasks.push({ text: task, completed: false });
        saveTasksToStorage(tasks);
        renderTasks();
        input.value = '';
    }
}

function loadTasks() {
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById('todo-list');
    list.innerHTML = '';
    const tasks = getTasksFromStorage();

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
            <div>
                <button class="complete-btn">${task.completed ? 'Undo' : 'Complete'}</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        listItem.querySelector('.complete-btn').addEventListener('click', () => toggleTaskCompletion(index));
        listItem.querySelector('.delete-btn').addEventListener('click', () => deleteTask(index));
        list.appendChild(listItem);
    });
}

function toggleTaskCompletion(index) {
    const tasks = getTasksFromStorage();
    tasks[index].completed = !tasks[index].completed;
    saveTasksToStorage(tasks);
    renderTasks();
}

function deleteTask(index) {
    const tasks = getTasksFromStorage();
    tasks.splice(index, 1);
    saveTasksToStorage(tasks);
    renderTasks();
}

function clearAllTasks() {
    localStorage.removeItem('tasks');
    renderTasks();
}

function getTasksFromStorage() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
