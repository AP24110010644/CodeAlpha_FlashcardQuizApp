let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
  { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
  { question: "What does CSS stand for?", answer: "Cascading Style Sheets" },
  { question: "Which language is used for web interactivity?", answer: "JavaScript" }
];

let currentIndex = 0;
let editingIndex = null;

const questionText = document.getElementById("cardQuestion");
const answerText = document.getElementById("cardAnswer");
const counter = document.getElementById("counter");
const list = document.getElementById("flashcardList");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const saveBtn = document.getElementById("saveBtn");

function saveToLocalStorage() {
  localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

function displayCard() {
  if (flashcards.length === 0) {
    questionText.textContent = "No flashcards available. Add a new card.";
    answerText.textContent = "";
    counter.textContent = "0 / 0";
    return;
  }
  questionText.textContent = flashcards[currentIndex].question;
  answerText.textContent = flashcards[currentIndex].answer;
  answerText.classList.add("hidden");
  counter.textContent = `${currentIndex + 1} / ${flashcards.length}`;
}

function showAnswer() {
  answerText.classList.toggle("hidden");
}

function nextCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex + 1) % flashcards.length;
  displayCard();
}

function previousCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  displayCard();
}

function saveFlashcard() {
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    alert("Please enter both question and answer.");
    return;
  }

  if (editingIndex === null) {
    flashcards.push({ question, answer });
  } else {
    flashcards[editingIndex] = { question, answer };
    editingIndex = null;
    saveBtn.textContent = "Add Flashcard";
  }

  questionInput.value = "";
  answerInput.value = "";
  saveToLocalStorage();
  renderList();
  displayCard();
}

function editFlashcard(index) {
  questionInput.value = flashcards[index].question;
  answerInput.value = flashcards[index].answer;
  editingIndex = index;
  saveBtn.textContent = "Update Flashcard";
}

function deleteFlashcard(index) {
  flashcards.splice(index, 1);
  if (currentIndex >= flashcards.length) currentIndex = 0;
  saveToLocalStorage();
  renderList();
  displayCard();
}

function renderList() {
  list.innerHTML = "";
  flashcards.forEach((card, index) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <div><strong>${card.question}</strong><br><small>${card.answer}</small></div>
      <div class="list-buttons">
        <button onclick="editFlashcard(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteFlashcard(${index})">Delete</button>
      </div>
    `;
    list.appendChild(item);
  });
}

renderList();
displayCard();
