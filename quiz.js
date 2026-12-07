document.addEventListener('DOMContentLoaded', () => {
  // Quiz data: questions, options, and correct answer index
  const quizData = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Lisbon"],
      answer: 2
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: 1
    },
    {
      question: "Who wrote 'Hamlet'?",
      options: ["Barack Obama", "William Shakespeare", "Mark Twain", "Leo Tolstoy"],
      answer: 1
    },
    {
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      answer: 3
    },
    {
      question: "What is the chemical symbol for water?",
      options: ["O2", "H2O", "CO2", "NaCl"],
      answer: 1
    }
  ];

  // DOM elements
  const startScreen = document.getElementById('start-screen');
  const quizScreen = document.getElementById('Quiz-screen');
  const resultScreen = document.getElementById('result-screen');
  const startBtn = document.getElementById('start-btn');
  const questionText = document.getElementById('question-test');
  const currentQuestionNum = document.querySelector('#current-question');
  const totalQuestions = document.querySelector('#current-question + span');
  const scoreDisplay = document.getElementById('score');
  const answerContainer = document.getElementById('answer-container');
  const progressBar = document.getElementById('progress');
  const finalScore = document.getElementById('final-score');
  const maxScore = document.getElementById('max-score');
  const resultMessage = document.getElementById('result-message');
  const restartBtn = document.getElementById('restart-btn');

  let currentQuestionIndex = 0;
  let score = 0;

  // Initialize total questions display
  totalQuestions.textContent = quizData.length;

  // Start Quiz
  startBtn.addEventListener('click', () => {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;
    showQuestion();
    updateProgressBar();
  });

  // Show question and options
  function showQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    currentQuestionNum.textContent = currentQuestionIndex + 1;

    // Clear previous answers
    answerContainer.innerHTML = '';

    // Create buttons for each option
    currentQuestion.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.classList.add('answer-btn');
      button.textContent = option;
      button.addEventListener('click', () => selectAnswer(index));
      answerContainer.appendChild(button);
    });
  }

  // Handle answer selection
  function selectAnswer(selectedIndex) {
    const correctIndex = quizData[currentQuestionIndex].answer;
    if (selectedIndex === correctIndex) {
      score++;
      scoreDisplay.textContent = score;
    }

    // Disable all buttons after selection
    Array.from(answerContainer.children).forEach(btn => btn.disabled = true);

    // Highlight correct and wrong answers
    Array.from(answerContainer.children).forEach((btn, idx) => {
      if (idx === correctIndex) {
        btn.style.backgroundColor = '#4CAF50'; // green
        btn.style.color = 'white';
      } else if (idx === selectedIndex) {
        btn.style.backgroundColor = '#f44336'; // red
        btn.style.color = 'white';
      }
    });

    // Move to next question after delay
    setTimeout(() => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) {
        showQuestion();
        updateProgressBar();
      } else {
        showResult();
      }
    }, 1000);
  }

  // Update progress bar
  function updateProgressBar() {
    const progressPercent = ((currentQuestionIndex) / quizData.length) * 100;
    progressBar.style.width = progressPercent + '%';
  }

  // Show result screen
  function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScore.textContent = score;
    maxScore.textContent = quizData.length;

    // Display message based on score
    const percentage = (score / quizData.length) * 100;
    if (percentage === 100) {
      resultMessage.textContent = "Excellent! Perfect score!";
    } else if (percentage >= 80) {
      resultMessage.textContent = "Great job!";
    } else if (percentage >= 50) {
      resultMessage.textContent = "Good effort!";
    } else {
      resultMessage.textContent = "Better luck next time!";
    }
  }

  // Restart quiz
  restartBtn.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
  });
});