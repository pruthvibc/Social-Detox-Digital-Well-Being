# Social Detox & Digital Well-Being

A web application designed to help users manage screen time, stay focused, and improve digital well-being. It promotes healthy digital habits by tracking screen usage, giving detox remainders, and encouraging mindful tech consumption.

---

## Features

## **Screen Time Tracker**  
   - Users can log daily screen usage hours.  
   - Visualizes last 7 days of screen time in a graph.  
   - Provides messages based on screen usage:
     - 0-2 hours → "Great! You’re maintaining a healthy balance 💪"
     - 2-5 hours → "Try to take short breaks every hour 🌿"
     - 5+ hours → "Too much screen time! Take a 30-min digital detox 🧘"

## **Motivational Quotes**  
   - Click a button to see a random motivational quote.  
   - Encourages mindfulness and screen breaks.

## **Focus Timer**  
   - Set a custom focus session in minutes.  
   - Displays countdown timer and progress bar.  
   - Alerts the user when the session ends.  
   - Suggests fun break activities.  
   - Tracks consecutive focus days (focus streak).  
   - Plays a chime sound (`chime.mp3`) on session completion.

## **To-Do List with Reminders**  
   - Add tasks with time reminders.  
   - Tasks are saved in local storage.  
   - Alerts users at the scheduled time.  
   - Delete completed tasks.  

## **Dark Mode**  
   - Toggle dark/light mode for better viewing comfort.  

---

## Folder Structure

DigitalDetoxProject/
├─ index.html # Main HTML file
├─ style.css # Stylesheet
├─ script.js # JavaScript functionality
├─ assets/
│ └─ chime.mp3 # Sound for focus timer
└─ README.md # Project documentation


---

## Technologies Used

- HTML5  
- CSS3  
- JavaScript (Vanilla JS)  
- Chart.js (for screen time graph)  
- Local Storage API  

---

## How to Run the Project

1. Clone or download the repository.  
2. Make sure all files are in the same folder.  
3. Open `index.html` in a web browser.  
4. Ensure `assets/chime.mp3` is in the `assets` folder for timer sound.  

---

## License

This project is for educational purposes and can be freely used or modified.