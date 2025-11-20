/**
 * Class Quiz - Mengelola kuis edukasi
 * Menerapkan prinsip SOLID: Single Responsibility Principle
 */
class Quiz {
    #questions;
    #currentQuestionIndex;
    #userAnswers;
    #score;

    constructor(questions) {
        this.#questions = questions;
        this.#currentQuestionIndex = 0;
        this.#userAnswers = [];
        this.#score = 0;
    }

    // Getter methods (Encapsulation)
    getCurrentQuestion() {
        if (this.#currentQuestionIndex < this.#questions.length) {
            return this.#questions[this.#currentQuestionIndex];
        }
        return null;
    }

    getTotalQuestions() {
        return this.#questions.length;
    }

    getCurrentQuestionIndex() {
        return this.#currentQuestionIndex;
    }

    getScore() {
        return this.#score;
    }

    /**
     * Menjawab pertanyaan saat ini
     */
    answerQuestion(answerIndex) {
        const question = this.getCurrentQuestion();
        if (!question) {
            throw new Error("No current question available");
        }

        const answer = {
            questionIndex: this.#currentQuestionIndex,
            selectedAnswer: answerIndex,
            correctAnswer: question.correctAnswer,
            isCorrect: answerIndex === question.correctAnswer
        };

        this.#userAnswers.push(answer);

        if (answer.isCorrect) {
            this.#score++;
        }

        return answer;
    }

    /**
     * Pindah ke pertanyaan berikutnya
     */
    nextQuestion() {
        if (this.#currentQuestionIndex < this.#questions.length - 1) {
            this.#currentQuestionIndex++;
            return true;
        }
        return false;
    }

    /**
     * Kembali ke pertanyaan sebelumnya
     */
    previousQuestion() {
        if (this.#currentQuestionIndex > 0) {
            this.#currentQuestionIndex--;
            return true;
        }
        return false;
    }

    /**
     * Reset kuis
     */
    reset() {
        this.#currentQuestionIndex = 0;
        this.#userAnswers = [];
        this.#score = 0;
    }

    /**
     * Cek apakah kuis sudah selesai
     */
    isComplete() {
        return this.#userAnswers.length === this.#questions.length;
    }

    /**
     * Render pertanyaan saat ini
     */
    renderQuestion() {
        const question = this.getCurrentQuestion();
        if (!question) {
            return null;
        }

        const questionElement = document.createElement('div');
        questionElement.className = 'quiz-question';
        questionElement.innerHTML = `
            <h3>Pertanyaan ${this.#currentQuestionIndex + 1} dari ${this.#questions.length}</h3>
            <p>${question.question}</p>
        `;

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'quiz-options';

        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.dataset.index = index;
            optionElement.textContent = option;
            optionsContainer.appendChild(optionElement);
        });

        questionElement.appendChild(optionsContainer);

        return questionElement;
    }

    /**
     * Render hasil kuis
     */
    renderResult() {
        const resultElement = document.createElement('div');
        resultElement.className = 'quiz-result';

        const percentage = Math.round((this.#score / this.#questions.length) * 100);
        let message = '';
        let emoji = '';

        if (percentage >= 80) {
            message = 'Luar biasa! Pengetahuan Kamu tentang kesetaraan gender sangat baik!';
            emoji = '🎉';
        } else if (percentage >= 60) {
            message = 'Bagus! Kamu memiliki pemahaman yang baik tentang kesetaraan gender.';
            emoji = '👍';
        } else {
            message = 'Terus belajar! Baca lebih banyak artikel untuk meningkatkan pemahaman Kamu.';
            emoji = '📚';
        }

        resultElement.innerHTML = `
            <h3>Hasil Kuis</h3>
            <div class="quiz-score">${this.#score}/${this.#questions.length}</div>
            <p>${percentage}% Benar</p>
            <p>${emoji} ${message}</p>
            <button class="btn-primary" id="restartQuizBtn">Ulangi Kuis</button>
        `;

        return resultElement;
    }

    /**
     * Get semua jawaban user
     */
    getUserAnswers() {
        return [...this.#userAnswers];
    }
}

