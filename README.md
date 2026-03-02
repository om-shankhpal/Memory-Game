# 🧠 Memory Card Game

A simple and interactive memory matching game built using **HTML, CSS, and Vanilla JavaScript**.

The goal is to flip cards and find matching fruit pairs. Each correct match earns points. Match all pairs to complete the game.

---

## 🎮 How to Play

1. Click on a card to reveal it.
2. Click a second card to try and find its match.
3. If both cards match:

   * They stay revealed.
   * You earn **10 points**.
4. If they do not match:

   * Both cards flip back.
5. Match all pairs to finish the game.
6. Click **Restart** to start a new game.

---

## ✨ Features

* 16 cards (8 matching pairs)
* Random shuffle every time the page loads
* Score tracking system
* Win detection screen
* Restart button
* Built using pure JavaScript (no external libraries)

---

## 📂 Project Structure

```
Memory-Game/
│
├── index.html      # Main HTML structure
├── style.css       # Styling for the game
├── gameTwo.js      # Game logic
└── images/         # Card and background images
```

---

## 🧩 How It Works

* Card data is stored in an array containing `name` and `img`.
* The array contains duplicated items to create matching pairs.
* The cards are shuffled using:

```javascript
card.sort(() => 0.5 - Math.random());
```

* When a card is clicked:

  * The image changes from blank to the fruit image.
  * The selected cards are stored.
* Once two cards are selected:

  * The game checks if they match.
  * If matched, they stay revealed and score increases.
  * If not, they flip back.

The game ends when all pairs are matched.

---

## 🏆 Scoring

* Each correct match = **+10 points**
* Final score is displayed on the screen.
* Game ends when all pairs are found.

---

## 🚀 How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/om-shankhpal/Memory-Game.git
```

2. Open the project folder.
3. Open `index.html` in your browser.

No installation or dependencies required.

---

## 🛠 Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* DOM Manipulation
* Event Handling

---

## 👨‍💻 Author

**Om Shankhpal**
---

This project was created as a beginner-friendly JavaScript project to practice:

* Arrays
* Event listeners
* Game logic
* DOM manipulation
