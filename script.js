let screenTimeData = JSON.parse(localStorage.getItem("screenTimeData")) || [];
let screenChart;

function initScreenChart() {
    const ctx = document.getElementById('screenChart').getContext('2d');
    screenChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: screenTimeData.map(d => d.date) || [],
            datasets: [{
                label: 'Hours of Screen Time',
                data: screenTimeData.map(d => d.hours) || [],
                backgroundColor: 'rgba(46, 125, 50, 0.7)',
                borderColor: 'rgba(46, 125, 50, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: { y: { beginAtZero: true, max: 12 } }
        }
    });
}

function renderScreenChart() {
    if (screenChart) screenChart.destroy();
    const ctx = document.getElementById('screenChart').getContext('2d');
    screenChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: screenTimeData.map(d => d.date),
            datasets: [{
                label: 'Hours of Screen Time',
                data: screenTimeData.map(d => d.hours),
                backgroundColor: 'rgba(46, 125, 50, 0.7)'
            }]
        },
        options: { scales: { y: { beginAtZero: true } } }
    });
}

function checkUsage() {
    let hours = document.getElementById("hours").value;
    let result = document.getElementById("result");

    if (hours === "") {
        result.innerText = "Please enter your screen time!";
        return;
    }

    hours = parseFloat(hours);

    if (hours <= 2) {
        result.innerText = "Great! You’re maintaining a healthy balance 💪";
    } else if (hours <= 5) {
        result.innerText = "Try to take short breaks every hour 🌿";
    } else {
        result.innerText = "Too much screen time! Take a 30-min digital detox 🧘";
    }

    const today = new Date().toLocaleDateString();
    screenTimeData.push({ date: today, hours: hours });
    if (screenTimeData.length > 7) screenTimeData.shift();
    localStorage.setItem("screenTimeData", JSON.stringify(screenTimeData));

    renderScreenChart();
}

function showQuote() {
    const quotes = [
        "Almost everything will work again if you unplug it for a few minutes — including you. 💚",
        "Don’t let your phone steal your time; own your moments. 📱✨",
        "There’s life beyond the screen — go live it. 🌄",
        "Being present is the best present you can give yourself. 🎁",
        "Technology is a tool, not a trap. 🔓",
        "Look up, breathe, and smile — the world is waiting. 🌍"
    ];

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteElem = document.getElementById("quote");
    quoteElem.innerText = randomQuote;
    quoteElem.style.backgroundColor = `hsl(${Math.random() * 360}, 50%, 85%)`;
}

function startReminder() {
    setInterval(() => {
        alert("⏰ Time to take a short digital break! Stretch, breathe, and look away from the screen 🌿");
    }, 300000); // every 5 minutes
}

let timerInterval;
function startTimer() {
    let minutes = parseInt(document.getElementById("minutes").value);
    let display = document.getElementById("timer-display");
    let progressBar = document.getElementById("progress-bar");

    if (isNaN(minutes) || minutes <= 0) {
        display.innerText = "Please enter a valid time!";
        return;
    }

    let time = minutes * 60;
    let totalTime = time;
    clearInterval(timerInterval);
    progressBar.style.width = "0%";

    timerInterval = setInterval(() => {
        let mins = Math.floor(time / 60);
        let secs = time % 60;
        display.innerText = `${mins}:${secs < 10 ? "0" : ""}${secs} remaining`;

        let progress = ((totalTime - time) / totalTime) * 100;
        progressBar.style.width = progress + "%";

        time--;

        if (time < 0) {
            clearInterval(timerInterval);
            display.innerText = "🎉 Focus session complete! Take a break 🧘‍♂️";
            alert("Time’s up! Great job staying focused 🌿");

            const audio = new Audio('assets/chime.mp3');
            audio.play();

            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                const emojis = ["🎊","🎉","💖","⭐"];
                confetti.innerText = emojis[Math.floor(Math.random() * emojis.length)];
                confetti.style.position = "absolute";
                confetti.style.top = Math.random() * window.innerHeight + "px";
                confetti.style.left = Math.random() * window.innerWidth + "px";
                confetti.style.fontSize = Math.random() * 30 + 15 + "px";
                confetti.style.zIndex = 9999;
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 3000);
            }

            const activities = [
                "Take a 5-min walk 🚶‍♂️",
                "Stretch your body 🧘‍♀️",
                "Drink a glass of water 💧",
                "Look outside for a few minutes 🌳",
                "Close your eyes and breathe deeply 😌",
                "Do a quick desk exercise 💪"
            ];
            alert("💡 Fun Break Idea: " + activities[Math.floor(Math.random() * activities.length)]);

            updateFocusStreak();
        }
    }, 1000);
}

function updateFocusStreak() {
    const today = new Date().toLocaleDateString();
    let streakData = JSON.parse(localStorage.getItem("focusStreak")) || { lastDate: "", streak: 0 };

    if (streakData.lastDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toLocaleDateString();

    if (streakData.lastDate === yesterdayStr) streakData.streak += 1;
    else streakData.streak = 1;

    streakData.lastDate = today;
    localStorage.setItem("focusStreak", JSON.stringify(streakData));
    updateStreakDisplay();
}

function updateStreakDisplay() {
    let streakDiv = document.getElementById("streak-display");
    if (!streakDiv) {
        streakDiv = document.createElement("div");
        streakDiv.id = "streak-display";
        streakDiv.style.marginTop = "15px";
        streakDiv.style.fontSize = "1.2rem";
        streakDiv.style.fontWeight = "bold";
        document.querySelector(".focus-timer").appendChild(streakDiv);
    }
    const streakData = JSON.parse(localStorage.getItem("focusStreak")) || { streak: 0 };
    streakDiv.innerText = `🔥 Focus Streak: ${streakData.streak} day(s)`;
}

let tasks = [];

function addTask() {
    const taskInput = document.getElementById("task").value;
    const taskTime = document.getElementById("taskTime").value;

    if (!taskInput || !taskTime) {
        alert("Please enter task and time!");
        return;
    }

    tasks.push({ name: taskInput, time: taskTime, notified: false });
    saveTasks();
    renderTasks();

    document.getElementById("task").value = "";
    document.getElementById("taskTime").value = "";
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerText = `${task.name} - ${task.time}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "❌";
        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks();
}

setInterval(() => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`;
    tasks.forEach(task => {
        if (!task.notified && task.time === currentTime) {
            alert(`⏰ Reminder: ${task.name}`);
            task.notified = true;
            saveTasks();
            renderTasks();
        }
    });
}, 60000);

const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

window.onload = () => {
    startReminder();
    loadTasks();
    updateStreakDisplay();
    initScreenChart();
};
