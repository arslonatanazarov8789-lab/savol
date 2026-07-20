// 20 ta Savollar ro'yxati
const questions = [
    // C++ bo'limi (1-8)
    {
        question: "1. C++ tilida ma'lumotlarni ekranga chiqarish uchun qaysi obyektdan foydalaniladi?",
        options: ["cin", "cout", "print", "output"],
        correct: 1
    },
    {
        question: "2. C++ tilida butun sonlarni saqlash uchun qaysi ma'lumot turidan foydalaniladi?",
        options: ["float", "char", "int", "double"],
        correct: 2
    },
    {
        question: "3. Har bir C++ dasturi qaysi funksiyadan boshlanishi shart?",
        options: ["start()", "main()", "init()", "run()"],
        correct: 1
    },
    {
        question: "4. C++ tilida koddagi izohlar (comments) bir qator uchun qanday yoziladi?",
        options: ["", "/* izoh */", "// izoh", "# izoh"],
        correct: 2
    },
    {
        question: "5. 'cout << 5 + 3;' kodi ekranga nimani chiqaradi?",
        options: ["53", "8", "5+3", "Xatolik beradi"],
        correct: 1
    },
    {
        question: "6. Qaysi operator ikkita qiymatning tengligini tekshiradi?",
        options: ["=", "==", "===", "!="],
        correct: 1
    },
    {
        question: "7. C++ tilida yangi qatorga o'tish uchun nimadan foydalaniladi?",
        options: ["\\n yoki endl", "\\t", "space", "break"],
        correct: 0
    },
    {
        question: "8. Sikl (loop) yaratish uchun qaysi kalit so'z ishlatilmaydi?",
        options: ["for", "while", "do-while", "repeat"],
        correct: 3
    },

    // Tarmoqlar bo'limi (9-14)
    {
        question: "9. IP manzil nima uchun ishlatiladi?",
        options: ["Fayllarni siqish uchun", "Tarmoqdagi qurilmani bir qiymatli aniqlash uchun", "Kompyuterni tezlashtirish uchun", "Operatsion tizimni yangilash uchun"],
        correct: 1
    },
    {
        question: "10. LAN nimani anglatadi?",
        options: ["Large Area Network", "Local Area Network", "Long Access Node", "Logical Array Network"],
        correct: 1
    },
    {
        question: "11. Tarmoqdagi paketlarni to'g'ri yo'naltirish bilan shug'ullanuvchi qurilma nima deyiladi?",
        options: ["Router (Yo'naltirgich)", "Monitor", "Klaviatura", "Operativ xotira"],
        correct: 0
    },
    {
        question: "12. OSI modelida nechtagacha satx (layer) mavjud?",
        options: ["4", "5", "7", "8"],
        correct: 2
    },
    {
        question: "13. Wi-Fi texnologiyasi ma'lumotlarni uzatish uchun nimadan foydalanadi?",
        options: ["Kabel", "Radio to'lqinlar", "Lazer", "Ovoz to'lqinlari"],
        correct: 1
    },
    {
        question: "14. MAC manzil nechta belgidan (baytdan) iborat bo'ladi?",
        options: ["32 bit", "48 bit (6 bayt)", "128 bit", "16 bit"],
        correct: 1
    },

    // Internet bo'limi (15-20)
    {
        question: "15. HTTP qisqartmasining ma'nosi nima?",
        options: ["HyperText Transfer Protocol", "High Text Transfer Path", "Hyper Transfer Text Process", "Hard Text Test Protocol"],
        correct: 0
    },
    {
        question: "16. HTTPS protokolidagi 'S' harfi nimani anglatadi?",
        options: ["Speed", "Secure", "System", "Server"],
        correct: 1
    },
    {
        question: "17. DNS (Domain Name System) serverining asosiy vazifasi nima?",
        options: ["Saytlarni bloklash", "Domen nomlarini IP manzillarga o'girish", "Fayllarni yuklab olish", "Parollarni saqlash"],
        correct: 1
    },
    {
        question: "18. Qaysi biri veb-brauzer hisoblanmaydi?",
        options: ["Google Chrome", "Mozilla Firefox", "Linux", "Microsoft Edge"],
        correct: 2
    },
    {
        question: "19. URL nima?",
        options: ["Veb-sahifaning unikal manzili", "Kompyuter virusi", "Dasturlash tili", "Antivirus dasturi"],
        correct: 0
    },
    {
        question: "20. Qidiruv tizimlariga misol bo'la oladigan variantni ko'rsating:",
        options: ["Google, Yandex, Bing", "C++, Java, Python", "Windows, macOS, Android", "HTML, CSS, JS"],
        correct: 0
    }
];

// Elementlarni tanlab olish
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById('question-text');
const optionsEl = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const progressEl = document.getElementById('progress');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const scoreText = document.getElementById('score-text');
const restartBtn = document.getElementById('restart-btn');

// Testni boshlash funksiyasi
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizBox.classList.remove('hide');
    resultBox.classList.add('hide');
    showQuestion();
}

// Savolni ekranga chiqarish
function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;
    progressEl.innerText = `Savol ${currentQuestionIndex + 1} / ${questions.length}`;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index, button));
        optionsEl.appendChild(button);
    });
}

// Har bir savoldan oldin holatni tozalash
function resetState() {
    nextBtn.disabled = true;
    selectedOption = null;
    optionsEl.innerHTML = '';
}

// Javob variantini tanlash
function selectOption(index, button) {
    const buttons = optionsEl.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    
    button.classList.add('selected');
    selectedOption = index;
    nextBtn.disabled = false;
}

// Keyingi savolga o'tish tugmasi
nextBtn.addEventListener('click', () => {
    if (selectedOption === questions[currentQuestionIndex].correct) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Natijani ko'rsatish
function showResult() {
    quizBox.classList.add('hide');
    resultBox.classList.remove('hide');
    const percentage = Math.round((score / questions.length) * 100);
    scoreText.innerText = `Siz ${questions.length} ta savoldan ${score} tasiga to'g'ri javob berdingiz. (${percentage}%)`;
}

// Qayta urinish
restartBtn.addEventListener('click', startQuiz);

// Dasturni ishga tushirish
startQuiz();