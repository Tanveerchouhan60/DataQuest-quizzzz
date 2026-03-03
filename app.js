// ==========================================
//  DataQuest — Simple Quiz App Logic
// ==========================================

(function () {
    // Check if user is logged in
    var currentUser = sessionStorage.getItem('quizUser');
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Get DOM elements
    var categorySection = document.getElementById('categorySection');
    var categoryGrid = document.getElementById('categoryGrid');
    var quizContent = document.getElementById('quizContent');
    var questionText = document.getElementById('questionText');
    var questionBadge = document.getElementById('questionBadge');
    var optionsList = document.getElementById('optionsList');
    var explanation = document.getElementById('explanation');
    var explanationText = document.getElementById('explanationText');
    var nextBtnContainer = document.getElementById('nextBtnContainer');
    var nextBtn = document.getElementById('nextBtn');
    var progressFill = document.getElementById('progressFill');
    var qNum = document.getElementById('qNum');
    var qTotal = document.getElementById('qTotal');
    var catLabel = document.getElementById('catLabel');
    var timerBox = document.getElementById('timerBox');
    var scoreDisplay = document.getElementById('scoreDisplay');
    var currentScoreEl = document.getElementById('currentScore');
    var totalQuestionsEl = document.getElementById('totalQuestions');
    var userGreeting = document.getElementById('userGreeting');

    // Helper to escape HTML
    function escapeHTML(str) {
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // State variables
    var score = 0;
    var totalAnswered = 0;
    var timerInterval = null;
    var timeLeft = 15;
    var answered = false;
    var categoryScores = {};
    var allQuestions = [];
    var globalQuestionIndex = 0;

    // Initialize
    function init() {
        var displayName = currentUser.charAt(0).toUpperCase() + currentUser.slice(1);
        userGreeting.textContent = displayName;
        renderCategories();
        nextBtn.addEventListener('click', nextQuestion);
    }

    // Render category cards
    function renderCategories() {
        categoryGrid.innerHTML = '';

        for (var i = 0; i < quizCategories.length; i++) {
            var cat = quizCategories[i];
            var card = document.createElement('div');
            card.className = 'category-card';
            card.innerHTML =
                '<span class="card-icon">' + cat.icon + '</span>' +
                '<h3>' + cat.name + '</h3>' +
                '<p>' + cat.description + '</p>' +
                '<span class="card-badge">5 Questions · 15s each</span>';
            card.addEventListener('click', (function (catId) {
                return function () { startQuiz(catId); };
            })(cat.id));
            categoryGrid.appendChild(card);
        }

        // All Categories card
        var allCard = document.createElement('div');
        allCard.className = 'category-card';
        allCard.innerHTML =
            '<span class="card-icon">🎯</span>' +
            '<h3>All Categories</h3>' +
            '<p>Challenge yourself with all 20 questions across every topic!</p>' +
            '<span class="card-badge">20 Questions · Full Quiz</span>';
        allCard.addEventListener('click', function () { startQuiz('all'); });
        categoryGrid.appendChild(allCard);
    }

    // Start quiz
    function startQuiz(categoryId) {
        score = 0;
        totalAnswered = 0;
        globalQuestionIndex = 0;
        categoryScores = {};
        allQuestions = [];

        if (categoryId === 'all') {
            var order = ['python', 'statistics', 'datascience', 'mathematics'];
            for (var i = 0; i < order.length; i++) {
                var catId = order[i];
                var catInfo = null;
                for (var j = 0; j < quizCategories.length; j++) {
                    if (quizCategories[j].id === catId) {
                        catInfo = quizCategories[j];
                        break;
                    }
                }
                var questions = quizQuestions[catId];
                for (var k = 0; k < questions.length; k++) {
                    var q = questions[k];
                    allQuestions.push({
                        question: q.question,
                        options: q.options,
                        correct: q.correct,
                        explanation: q.explanation,
                        categoryId: catId,
                        categoryName: catInfo.name,
                        icon: catInfo.icon
                    });
                }
                categoryScores[catId] = 0;
            }
        } else {
            var catInfo = null;
            for (var j = 0; j < quizCategories.length; j++) {
                if (quizCategories[j].id === categoryId) {
                    catInfo = quizCategories[j];
                    break;
                }
            }
            var questions = quizQuestions[categoryId];
            for (var k = 0; k < questions.length; k++) {
                var q = questions[k];
                allQuestions.push({
                    question: q.question,
                    options: q.options,
                    correct: q.correct,
                    explanation: q.explanation,
                    categoryId: categoryId,
                    categoryName: catInfo.name,
                    icon: catInfo.icon
                });
            }
            categoryScores[categoryId] = 0;
        }

        // Update UI
        categorySection.style.display = 'none';
        quizContent.classList.add('active');
        scoreDisplay.style.display = 'flex';
        totalQuestionsEl.textContent = allQuestions.length;
        qTotal.textContent = allQuestions.length;

        showQuestion();
    }

    // Show question
    function showQuestion() {
        if (globalQuestionIndex >= allQuestions.length) {
            finishQuiz();
            return;
        }

        var q = allQuestions[globalQuestionIndex];
        answered = false;

        // Update progress
        qNum.textContent = globalQuestionIndex + 1;
        var progress = (globalQuestionIndex / allQuestions.length) * 100;
        progressFill.style.width = progress + '%';

        // Update labels
        catLabel.textContent = q.icon + ' ' + q.categoryName;
        questionBadge.textContent = q.categoryName;
        questionText.textContent = q.question;

        // Render options
        var letters = ['A', 'B', 'C', 'D'];
        optionsList.innerHTML = '';
        for (var i = 0; i < q.options.length; i++) {
            var btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML =
                '<span class="option-letter">' + letters[i] + '</span>' +
                '<span>' + escapeHTML(q.options[i]) + '</span>';
            btn.addEventListener('click', (function (index) {
                return function () { selectOption(index); };
            })(i));
            optionsList.appendChild(btn);
        }

        // Hide explanation and next button
        explanation.classList.remove('show');
        nextBtnContainer.classList.remove('show');

        // Start timer
        startTimer();
    }

    // Select option
    function selectOption(index) {
        if (answered) return;
        answered = true;
        clearInterval(timerInterval);

        var q = allQuestions[globalQuestionIndex];
        var options = optionsList.querySelectorAll('.option-btn');

        // Disable all options
        for (var i = 0; i < options.length; i++) {
            options[i].classList.add('disabled');
        }

        // Mark correct and wrong
        if (index === q.correct) {
            options[index].classList.add('correct');
            score++;
            categoryScores[q.categoryId] = (categoryScores[q.categoryId] || 0) + 1;
            showToast('Correct! ✅', 'success');
        } else {
            options[index].classList.add('wrong');
            options[q.correct].classList.add('correct');
            showToast('Wrong! The answer was: ' + q.options[q.correct], 'error');
        }

        totalAnswered++;
        currentScoreEl.textContent = score;

        // Show explanation
        explanationText.textContent = q.explanation;
        explanation.classList.add('show');

        // Show next button
        nextBtnContainer.classList.add('show');

        // Update button text for last question
        if (globalQuestionIndex === allQuestions.length - 1) {
            nextBtn.textContent = 'See Results 🏆';
        } else {
            nextBtn.textContent = 'Next Question →';
        }
    }

    // Next question
    function nextQuestion() {
        globalQuestionIndex++;
        showQuestion();
    }

    // Timer
    function startTimer() {
        timeLeft = 15;
        timerBox.textContent = '⏱ 15s';
        timerBox.className = 'timer-box';

        clearInterval(timerInterval);
        timerInterval = setInterval(function () {
            timeLeft--;
            timerBox.textContent = '⏱ ' + timeLeft + 's';

            // Change color based on time
            if (timeLeft <= 5) {
                timerBox.className = 'timer-box danger';
            } else if (timeLeft <= 8) {
                timerBox.className = 'timer-box warning';
            }

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                if (!answered) {
                    answered = true;
                    var q = allQuestions[globalQuestionIndex];
                    var options = optionsList.querySelectorAll('.option-btn');
                    for (var i = 0; i < options.length; i++) {
                        options[i].classList.add('disabled');
                    }
                    options[q.correct].classList.add('correct');

                    totalAnswered++;
                    currentScoreEl.textContent = score;

                    showToast("Time's up! ⏰", 'error');
                    explanationText.textContent = q.explanation;
                    explanation.classList.add('show');
                    nextBtnContainer.classList.add('show');

                    if (globalQuestionIndex === allQuestions.length - 1) {
                        nextBtn.textContent = 'See Results 🏆';
                    }
                }
            }
        }, 1000);
    }

    // Finish quiz
    function finishQuiz() {
        clearInterval(timerInterval);

        var results = {
            totalScore: score,
            totalQuestions: allQuestions.length,
            categoryScores: categoryScores
        };
        sessionStorage.setItem('quizResults', JSON.stringify(results));
        window.location.href = 'results.html';
    }

    // Toast notification
    function showToast(message, type) {
        // Remove existing toasts
        var existing = document.querySelectorAll('.toast');
        for (var i = 0; i < existing.length; i++) {
            existing[i].remove();
        }

        var toast = document.createElement('div');
        toast.className = 'toast ' + type;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(function () { toast.remove(); }, 3000);
    }

    // Start the app
    init();

})();
