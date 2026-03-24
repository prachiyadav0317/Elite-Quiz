const questionBank = [
    { q: "What is the capital of France?", a: ["Berlin", "Madrid", "Paris", "Rome"], c: 2 },
    { q: "Which planet is known as the Red Planet?", a: ["Venus", "Mars", "Jupiter", "Saturn"], c: 1 },
    { q: "Who wrote 'Romeo and Juliet'?", a: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], c: 1 },
    { q: "What is the largest ocean on Earth?", a: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], c: 3 },
    { q: "In which year did World War II end?", a: ["1943", "1944", "1945", "1946"], c: 2 },
    { q: "What is the smallest prime number?", a: ["0", "1", "2", "3"], c: 2 },
    { q: "Which element has the chemical symbol 'O'?", a: ["Gold", "Silver", "Oxygen", "Iron"], c: 2 },
    { q: "Who painted the Mona Lisa?", a: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], c: 2 },
    { q: "What is the capital of Japan?", a: ["Beijing", "Seoul", "Bangkok", "Tokyo"], c: 3 },
    { q: "Which is the longest river in the world?", a: ["Amazon", "Nile", "Yangtze", "Mississippi"], c: 1 },
    { q: "How many continents are there?", a: ["5", "6", "7", "8"], c: 2 },
    { q: "Who is known as the 'Father of Computers'?", a: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"], c: 1 },
    { q: "Which gas do plants absorb from the atmosphere?", a: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], c: 2 },
    { q: "What is the currency of the United Kingdom?", a: ["Euro", "Dollar", "Pound Sterling", "Yen"], c: 2 },
    { q: "Which is the largest desert in the world?", a: ["Sahara", "Gobi", "Kalahari", "Antarctic Desert"], c: 3 },
    { q: "Who was the first man to walk on the moon?", a: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"], c: 2 },
    { q: "What is the hardest natural substance on Earth?", a: ["Gold", "Iron", "Diamond", "Platinum"], c: 2 },
    { q: "Which country is home to the Kangaroo?", a: ["India", "South Africa", "Australia", "Brazil"], c: 2 },
    { q: "What is the chemical formula for water?", a: ["CO2", "H2O", "O2", "NaCl"], c: 1 },
    { q: "Who discovered Penicillin?", a: ["Marie Curie", "Albert Einstein", "Alexander Fleming", "Isaac Newton"], c: 2 },
    { q: "Which animal is the largest mammal in the world?", a: ["Elephant", "Blue Whale", "Giraffe", "Shark"], c: 1 },
    { q: "What is the main ingredient in hummus?", a: ["Lentils", "Chickpeas", "Peas", "Beans"], c: 1 },
    { q: "Which country gifted the Statue of Liberty to the USA?", a: ["UK", "France", "Germany", "Italy"], c: 1 },
    { q: "What is the tallest building in the world?", a: ["Empire State Building", "Burj Khalifa", "Shanghai Tower", "Taipei 101"], c: 1 },
    { q: "In which city were the first modern Olympics held?", a: ["Paris", "London", "Athens", "Rome"], c: 2 },
    { q: "What is the speed of light?", a: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], c: 0 },
    { q: "Which is the largest country by land area?", a: ["Canada", "USA", "China", "Russia"], c: 3 },
    { q: "Who wrote 'The Harry Potter' series?", a: ["J.R.R. Tolkien", "George R.R. Martin", "J.K. Rowling", "Stephen King"], c: 2 },
    { q: "What is the boiling point of water?", a: ["90°C", "100°C", "110°C", "120°C"], c: 1 },
    { q: "Which organ in the human body pumps blood?", a: ["Lungs", "Brain", "Liver", "Heart"], c: 3 },
    { q: "What is the capital of Italy?", a: ["Venice", "Florence", "Naples", "Rome"], c: 3 },
    { q: "Who was the first President of the United States?", a: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], c: 2 },
    { q: "Which planet is closest to the Sun?", a: ["Venus", "Mars", "Mercury", "Earth"], c: 2 },
    { q: "What is the largest organ of the human body?", a: ["Liver", "Brain", "Skin", "Heart"], c: 2 },
    { q: "Which language is the most spoken in the world?", a: ["Spanish", "English", "Mandarin Chinese", "Hindi"], c: 2 },
    { q: "What is the national animal of India?", a: ["Lion", "Elephant", "Tiger", "Peacock"], c: 2 },
    { q: "Who invented the telephone?", a: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Albert Einstein"], c: 2 },
    { q: "Which ocean is located between the Americas and Europe?", a: ["Pacific", "Indian", "Arctic", "Atlantic"], c: 3 },
    { q: "What is the capital of Australia?", a: ["Sydney", "Melbourne", "Canberra", "Perth"], c: 2 },
    { q: "Which state of matter has a definite volume but no definite shape?", a: ["Solid", "Liquid", "Gas", "Plasma"], c: 1 },
    { q: "Who is the author of 'The Origin of Species'?", a: ["Gregor Mendel", "Charles Darwin", "Alfred Wallace", "Louis Pasteur"], c: 1 },
    { q: "What is the smallest country in the world?", a: ["Monaco", "Nauru", "Vatican City", "San Marino"], c: 2 },
    { q: "Which is the highest mountain peak in the world?", a: ["K2", "Mount Everest", "Kangchenjunga", "Lhotse"], c: 1 },
    { q: "How many bones are there in an adult human body?", a: ["200", "206", "212", "218"], c: 1 },
    { q: "Who is known as the 'Iron Man of India'?", a: ["Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Mahatma Gandhi", "Subhash Chandra Bose"], c: 1 },
    { q: "What is the main gas found in the air we breathe?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], c: 2 },
    { q: "Which city is known as the 'Pink City' of India?", a: ["Udaipur", "Jaipur", "Jodhpur", "Bikaner"], c: 1 },
    { q: "Who won the FIFA World Cup in 2022?", a: ["France", "Brazil", "Argentina", "Germany"], c: 2 },
    { q: "What is the value of Pi (to two decimal places)?", a: ["3.12", "3.14", "3.16", "3.18"], c: 1 },
    { q: "Which is the largest bone in the human body?", a: ["Skull", "Femur", "Spine", "Humerus"], c: 1 }
];

let currentQuestions = [];
let questionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const timerLabel = document.getElementById('timer-label');
const timerPath = document.getElementById('timer-path-remaining');
const finalScore = document.getElementById('final-score');
const statAccuracy = document.getElementById('stat-accuracy');

// Shuffle function
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startQuiz() {
    score = 0;
    questionIndex = 0;
    currentQuestions = shuffle([...questionBank]).slice(0, 10);
    
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    showQuestion();
}

function showQuestion() {
    resetTimer();
    const q = currentQuestions[questionIndex];
    questionText.innerText = q.q;
    progressText.innerText = `Question ${questionIndex + 1}/10`;
    
    optionsContainer.innerHTML = '';
    q.a.forEach((option, index) => {
        const button = document.createElement('div');
        button.innerText = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });
    
    nextBtn.disabled = true;
    startTimer();
}

function startTimer() {
    timeLeft = 15;
    timerLabel.innerText = timeLeft;
    const TIME_LIMIT = 15;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerLabel.innerText = Math.max(0, timeLeft);
        
        // Update SVG circle
        const offset = 283 - (timeLeft / TIME_LIMIT) * 283;
        timerPath.style.strokeDashoffset = offset;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            autoRevealCorrect();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerPath.style.strokeDashoffset = 0;
}

function selectOption(index) {
    clearInterval(timerInterval);
    const q = currentQuestions[questionIndex];
    const options = optionsContainer.children;
    
    for (let i = 0; i < options.length; i++) {
        options[i].classList.add('disabled');
        if (i === q.c) {
            options[i].classList.add('correct');
        } else if (i === index) {
            options[i].classList.add('wrong');
        }
    }
    
    if (index === q.c) {
        score++;
    }
    
    nextBtn.disabled = false;
}

function autoRevealCorrect() {
    const q = currentQuestions[questionIndex];
    const options = optionsContainer.children;
    for (let i = 0; i < options.length; i++) {
        options[i].classList.add('disabled');
        if (i === q.c) options[i].classList.add('correct');
    }
    nextBtn.disabled = false;
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    finalScore.innerText = score;
    statAccuracy.innerText = (score / 10 * 100) + '%';
    
    const message = document.getElementById('result-message');
    if (score === 10) message.innerText = "Perfect! You're a GK Master!";
    else if (score >= 7) message.innerText = "Excellent performance!";
    else if (score >= 4) message.innerText = "Good effort, keep learning!";
    else message.innerText = "Don't give up! Try again.";
}

nextBtn.addEventListener('click', () => {
    questionIndex++;
    if (questionIndex < 10) {
        showQuestion();
    } else {
        showResults();
    }
});

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);

// Initialize with a slight delay for smooth animation on load
window.onload = () => {
    // We could auto-start or just show start screen
};
