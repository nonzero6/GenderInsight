/**
 * Main Application - SPA (Single Page Application)
 * Menerapkan prinsip SOLID: Open/Closed Principle
 * Aplikasi terbuka untuk ekstensi (fitur baru) tanpa perlu mengubah kode inti
 */

class GenderInsightApp {
    #articleRepository;
    #figureRepository;
    #bookmarkManager;
    #quiz;
    #currentPage;
    #currentDetail;
    #currentCategory;
    #themeStorageKey;

    constructor() {
        this.#articleRepository = new ArticleRepository();
        this.#figureRepository = new FigureRepository();
        this.#bookmarkManager = new BookmarkManager();
        this.#quiz = null;
        this.#currentPage = 'home';
        this.#currentDetail = null;
        this.#currentCategory = 'all';
        this.#themeStorageKey = 'genderinsight_theme';
    }

    /**
     * Initialize aplikasi
     */
    init() {
        // Load data (synchronous, dari data.js)
        this.#articleRepository.loadData();
        this.#figureRepository.loadData();

        // Setup data-driven UI
        this.#populateCategoryFilter();

        // Apply saved preferences
        this.#applySavedTheme();

        // Setup event listeners
        this.#setupNavigation();
        this.#setupSearch();
        this.#setupCategoryFilter();
        this.#setupBookmark();
        this.#setupQuiz();
        this.#setupMobileMenu();
        this.#setupThemeToggle();

        // Render halaman awal
        this.#renderPage('home');
    }

    /**
     * Setup navigation
     */
    #setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.#renderPage(page);
            });
        });
    }

    /**
     * Setup mobile menu toggle
     */
    #setupMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');

        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    /**
     * Apply theme preference jika ada
     */
    #applySavedTheme() {
        const savedTheme = localStorage.getItem(this.#themeStorageKey);
        const isDark = savedTheme === 'dark';
        document.body.classList.toggle('dark', isDark);
        this.#updateThemeToggleLabel(isDark);
    }

    /**
     * Setup theme toggle
     */
    #setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        themeToggle.addEventListener('click', () => {
            const shouldEnableDark = !document.body.classList.contains('dark');
            document.body.classList.toggle('dark', shouldEnableDark);
            localStorage.setItem(this.#themeStorageKey, shouldEnableDark ? 'dark' : 'light');
            this.#updateThemeToggleLabel(shouldEnableDark);
        });
    }

    /**
     * Update label/icon theme toggle
     */
    #updateThemeToggleLabel(isDark) {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    }

    /**
     * Setup search functionality
     */
    #setupSearch() {
        // Article search
        const articleSearchInput = document.getElementById('articleSearch');
        const articleSearchBtn = document.getElementById('articleSearchBtn');

        const performArticleSearch = () => {
            const keyword = articleSearchInput.value.trim();
            this.#renderArticles(keyword);
        };

        articleSearchBtn.addEventListener('click', performArticleSearch);
        articleSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performArticleSearch();
            }
        });

        // Figure search
        const figureSearchInput = document.getElementById('figureSearch');
        const figureSearchBtn = document.getElementById('figureSearchBtn');

        const performFigureSearch = () => {
            const keyword = figureSearchInput.value.trim();
            this.#renderFigures(keyword);
        };

        figureSearchBtn.addEventListener('click', performFigureSearch);
        figureSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performFigureSearch();
            }
        });
    }

    /**
     * Populate kategori filter
     */
    #populateCategoryFilter() {
        const categoryFilter = document.getElementById('categoryFilter');
        if (!categoryFilter) return;
        const categories = this.#articleRepository.getCategories();
        const options = [
            '<option value="all">Semua</option>',
            ...categories.map(category => `<option value="${category}">${category}</option>`)
        ];
        categoryFilter.innerHTML = options.join('');
        categoryFilter.value = this.#currentCategory;
    }

    /**
     * Setup kategori filter
     */
    #setupCategoryFilter() {
        const categoryFilter = document.getElementById('categoryFilter');
        if (!categoryFilter) return;
        categoryFilter.addEventListener('change', () => {
            this.#currentCategory = categoryFilter.value;
            this.#renderArticles();
        });
    }

    /**
     * Setup bookmark functionality
     */
    #setupBookmark() {
        // Event delegation untuk bookmark buttons
        document.addEventListener('click', async (e) => {
            if (e.target.closest('.bookmark-btn')) {
                const btn = e.target.closest('.bookmark-btn');
                const id = parseInt(btn.dataset.id);
                const type = btn.dataset.type;

                let item = null;
                if (type === 'article') {
                    const article = this.#articleRepository.getById(id);
                    if (article) {
                        item = article.getFavoriteData();
                    }
                } else if (type === 'figure') {
                    const figure = this.#figureRepository.getById(id);
                    if (figure) {
                        item = figure.getFavoriteData();
                    }
                }

                if (item) {
                    this.#bookmarkManager.toggleBookmark(item);
                    this.#updateBookmarkButtons();
                    if (this.#currentPage === 'bookmarks') {
                        this.#renderBookmarks();
                    }
                }
            }
        });
    }

    /**
     * Update semua bookmark buttons untuk menampilkan status
     */
    #updateBookmarkButtons() {
        document.querySelectorAll('.bookmark-btn').forEach(btn => {
            const id = parseInt(btn.dataset.id);
            const type = btn.dataset.type;
            const isBookmarked = this.#bookmarkManager.isBookmarked(id, type);
            
            const icon = btn.querySelector('.bookmark-icon');
            if (icon) {
                icon.textContent = isBookmarked ? '★' : '☆';
                btn.classList.toggle('active', isBookmarked);
            }
        });
    }

    /**
     * Setup quiz functionality
     */
    #setupQuiz() {
        const startQuizBtn = document.getElementById('startQuizBtn');
        if (startQuizBtn) {
            startQuizBtn.addEventListener('click', () => {
                this.#startQuiz();
            });
        }

        // Event delegation untuk quiz options
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quiz-option')) {
                const option = e.target.closest('.quiz-option');
                const index = parseInt(option.dataset.index);
                this.#selectQuizOption(index);
            }

            if (e.target.id === 'nextQuestionBtn') {
                this.#nextQuizQuestion();
            }

            if (e.target.id === 'prevQuestionBtn') {
                this.#prevQuizQuestion();
            }

            if (e.target.id === 'submitQuizBtn') {
                this.#submitQuiz();
            }

            if (e.target.id === 'restartQuizBtn') {
                this.#restartQuiz();
            }
        });
    }

    /**
     * Render halaman berdasarkan page name
     */
    #renderPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });

        // Show selected page
        const page = document.getElementById(pageName);
        if (page) {
            page.classList.add('active');
            this.#currentPage = pageName;

            // Render content based on page
            switch (pageName) {
                case 'home':
                    // Home page sudah ada di HTML
                    break;
                case 'articles':
                    this.#renderArticles();
                    break;
                case 'figures':
                    this.#renderFigures();
                    break;
                case 'quiz':
                    this.#renderQuizStart();
                    break;
                case 'bookmarks':
                    this.#renderBookmarks();
                    break;
            }
        }
    }

    /**
     * Render articles
     */
    #renderArticles(keyword = '') {
        const articlesList = document.getElementById('articlesList');
        if (!articlesList) return;

        const filterInput = document.getElementById('categoryFilter');
        if (filterInput) {
            filterInput.value = this.#currentCategory;
        }

        let articles = keyword 
            ? this.#articleRepository.search(keyword)
            : this.#articleRepository.getAll();

        if (this.#currentCategory && this.#currentCategory !== 'all') {
            const selectedCategory = this.#currentCategory.toLowerCase();
            articles = articles.filter(
                article => article.getCategory().toLowerCase() === selectedCategory
            );
        }

        articlesList.innerHTML = '';

        if (articles.length === 0) {
            articlesList.innerHTML = '<p class="empty-message">Tidak ada artikel yang ditemukan.</p>';
            return;
        }

        articles.forEach(article => {
            const articleElement = article.render();
            articlesList.appendChild(articleElement);
        });

        this.#updateBookmarkButtons();
        this.#setupReadMoreButtons();
    }

    /**
     * Render figures
     */
    #renderFigures(keyword = '') {
        const figuresList = document.getElementById('figuresList');
        if (!figuresList) return;

        let figures = keyword
            ? this.#figureRepository.search(keyword)
            : this.#figureRepository.getAll();

        figuresList.innerHTML = '';

        if (figures.length === 0) {
            figuresList.innerHTML = '<p class="empty-message">Tidak ada tokoh yang ditemukan.</p>';
            return;
        }

        figures.forEach(figure => {
            const figureElement = figure.render();
            figuresList.appendChild(figureElement);
        });

        this.#updateBookmarkButtons();
        this.#setupReadMoreButtons();
    }

    /**
     * Setup read more buttons
     */
    #setupReadMoreButtons() {
        document.querySelectorAll('.read-more-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.dataset.id);
                const item = btn.closest('.content-item');
                const type = item.dataset.type;

                if (type === 'article') {
                    this.#showArticleDetail(id);
                } else if (type === 'figure') {
                    this.#showFigureDetail(id);
                }
            });
        });
    }

    /**
     * Show article detail
     */
    #showArticleDetail(id) {
        const article = this.#articleRepository.getById(id);
        if (!article) return;

        const articlesList = document.getElementById('articlesList');
        if (!articlesList) return;

        const detailElement = article.renderDetail();
        articlesList.innerHTML = '';
        articlesList.appendChild(detailElement);

        this.#updateBookmarkButtons();

        // Setup back button
        const backBtn = detailElement.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.#renderArticles();
            });
        }
    }

    /**
     * Show figure detail
     */
    #showFigureDetail(id) {
        const figure = this.#figureRepository.getById(id);
        if (!figure) return;

        const figuresList = document.getElementById('figuresList');
        if (!figuresList) return;

        const detailElement = figure.renderDetail();
        figuresList.innerHTML = '';
        figuresList.appendChild(detailElement);

        this.#updateBookmarkButtons();

        // Setup back button
        const backBtn = detailElement.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.#renderFigures();
            });
        }
    }

    /**
     * Render quiz start screen
     */
    #renderQuizStart() {
        const quizStart = document.getElementById('quizStart');
        const quizContent = document.getElementById('quizContent');
        const quizResult = document.getElementById('quizResult');

        if (quizStart) quizStart.classList.remove('hidden');
        if (quizContent) quizContent.classList.add('hidden');
        if (quizResult) quizResult.classList.add('hidden');
    }

    /**
     * Start quiz
     */
    #startQuiz() {
        this.#quiz = new Quiz(QUIZ_QUESTIONS);
        this.#renderQuizQuestion();
    }

    /**
     * Render current quiz question
     */
    #renderQuizQuestion() {
        if (!this.#quiz) return;
        const quizStart = document.getElementById('quizStart');
        const quizContent = document.getElementById('quizContent');
        const quizResult = document.getElementById('quizResult');

        if (quizStart) quizStart.classList.add('hidden');
        if (quizResult) quizResult.classList.add('hidden');
        if (quizContent) {
            quizContent.classList.remove('hidden');
            quizContent.innerHTML = '';

            const questionElement = this.#quiz.renderQuestion();
            quizContent.appendChild(questionElement);

            // Add navigation buttons
            const navigation = document.createElement('div');
            navigation.className = 'quiz-navigation';
            
            if (this.#quiz.getCurrentQuestionIndex() > 0) {
                const prevBtn = document.createElement('button');
                prevBtn.id = 'prevQuestionBtn';
                prevBtn.className = 'btn-secondary';
                prevBtn.textContent = 'Sebelumnya';
                navigation.appendChild(prevBtn);
            }

            if (this.#quiz.getCurrentQuestionIndex() < this.#quiz.getTotalQuestions() - 1) {
                const nextBtn = document.createElement('button');
                nextBtn.id = 'nextQuestionBtn';
                nextBtn.className = 'btn-primary';
                nextBtn.textContent = 'Selanjutnya';
                navigation.appendChild(nextBtn);
            } else {
                const submitBtn = document.createElement('button');
                submitBtn.id = 'submitQuizBtn';
                submitBtn.className = 'btn-primary';
                submitBtn.textContent = 'Selesai';
                navigation.appendChild(submitBtn);
            }

            quizContent.appendChild(navigation);
        }
    }

    /**
     * Select quiz option
     */
    #selectQuizOption(index) {
        if (!this.#quiz) return;
        const question = this.#quiz.getCurrentQuestion();
        if (!question) return;

        // Remove previous selection
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Mark selected
        const option = document.querySelector(`.quiz-option[data-index="${index}"]`);
        if (option) {
            option.classList.add('selected');
        }
    }

    /**
     * Next quiz question
     */
    #nextQuizQuestion() {
        if (!this.#quiz) return;
        const selectedOption = document.querySelector('.quiz-option.selected');
        if (!selectedOption) {
            alert('Pilih jawaban terlebih dahulu!');
            return;
        }

        const answerIndex = parseInt(selectedOption.dataset.index);
        this.#quiz.answerQuestion(answerIndex);

        if (this.#quiz.nextQuestion()) {
            this.#renderQuizQuestion();
        }
    }

    /**
     * Previous quiz question
     */
    #prevQuizQuestion() {
        if (!this.#quiz) return;
        if (this.#quiz.previousQuestion()) {
            this.#renderQuizQuestion();
        }
    }

    /**
     * Submit quiz
     */
    #submitQuiz() {
        if (!this.#quiz) return;
        const selectedOption = document.querySelector('.quiz-option.selected');
        if (!selectedOption) {
            alert('Pilih jawaban terlebih dahulu!');
            return;
        }

        const answerIndex = parseInt(selectedOption.dataset.index);
        this.#quiz.answerQuestion(answerIndex);

        this.#showQuizResult();
    }

    /**
     * Show quiz result
     */
    #showQuizResult() {
        if (!this.#quiz) return;
        const quizStart = document.getElementById('quizStart');
        const quizContent = document.getElementById('quizContent');
        const quizResult = document.getElementById('quizResult');

        if (quizStart) quizStart.classList.add('hidden');
        if (quizContent) quizContent.classList.add('hidden');
        if (quizResult) {
            quizResult.classList.remove('hidden');
            quizResult.innerHTML = '';
            const resultElement = this.#quiz.renderResult();
            quizResult.appendChild(resultElement);
        }
    }

    /**
     * Restart quiz
     */
    #restartQuiz() {
        if (this.#quiz) {
            this.#quiz.reset();
        }
        this.#renderQuizStart();
    }

    /**
     * Render bookmarks
     */
    #renderBookmarks() {
        const bookmarksList = document.getElementById('bookmarksList');
        if (!bookmarksList) return;

        const bookmarks = this.#bookmarkManager.getAllBookmarks();

        bookmarksList.innerHTML = '';

        if (bookmarks.length === 0) {
            bookmarksList.innerHTML = '<p class="empty-message">Belum ada bookmark. Mulai bookmark artikel atau tokoh favorit Anda!</p>';
            return;
        }

        bookmarks.forEach(bookmark => {
            const bookmarkElement = document.createElement('div');
            bookmarkElement.className = 'content-item';
            bookmarkElement.innerHTML = `
                <button class="bookmark-btn active" data-id="${bookmark.id}" data-type="${bookmark.type}" aria-label="Remove bookmark">
                    <span class="bookmark-icon">★</span>
                </button>
                <h3>${bookmark.title}</h3>
                ${bookmark.category ? `<span class="category">${bookmark.category}</span>` : ''}
                ${bookmark.country ? `<p class="description"><strong>Negara:</strong> ${bookmark.country}</p>` : ''}
                <p class="description">${bookmark.description}</p>
            `;
            bookmarksList.appendChild(bookmarkElement);
        });

        this.#updateBookmarkButtons();
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new GenderInsightApp();
    app.init();
});

