/**
 * Repository Pattern - Menerapkan prinsip SOLID
 * - Single Responsibility: Setiap repository hanya mengelola satu jenis data
 * - Dependency Inversion: Bergantung pada abstraksi, bukan implementasi konkret
 */

/**
 * Abstract Repository Interface
 * Menerapkan prinsip SOLID: Dependency Inversion Principle
 */
class IRepository {
    getAll() {
        throw new Error("Method 'getAll()' must be implemented");
    }

    getById(id) {
        throw new Error("Method 'getById()' must be implemented");
    }

    search(keyword) {
        throw new Error("Method 'search()' must be implemented");
    }
}

/**
 * ArticleRepository - Menerapkan Single Responsibility Principle
 * Hanya bertanggung jawab untuk mengelola data artikel
 */
class ArticleRepository extends IRepository {
    #articles;

    constructor() {
        super();
        this.#articles = [];
    }

    /**
     * Load data dari data.js (embedded data)
     */
    loadData() {
        try {
            if (typeof ARTICLES_DATA === 'undefined') {
                throw new Error('ARTICLES_DATA is not defined. Make sure data.js is loaded.');
            }
            this.#articles = ARTICLES_DATA.map(item => 
                new Article(
                    item.id,
                    item.title,
                    item.content,
                    item.category,
                    item.author,
                    item.image
                )
            );
            return this.#articles;
        } catch (error) {
            console.error('Error loading articles:', error);
            return [];
        }
    }

    /**
     * Get semua artikel
     */
    getAll() {
        return [...this.#articles];
    }

    /**
     * Get artikel berdasarkan ID
     */
    getById(id) {
        return this.#articles.find(article => article.getId() === id) || null;
    }

    /**
     * Search artikel berdasarkan keyword
     */
    search(keyword) {
        if (!keyword || keyword.trim().length === 0) {
            return this.getAll();
        }
        return this.#articles.filter(article => article.search(keyword));
    }

    /**
     * Get artikel berdasarkan kategori
     */
    getByCategory(category) {
        return this.#articles.filter(
            article => article.getCategory().toLowerCase() === category.toLowerCase()
        );
    }

    /**
     * Get list kategori unik
     */
    getCategories() {
        const categories = new Set();
        this.#articles.forEach(article => categories.add(article.getCategory()));
        return Array.from(categories).sort();
    }
}

/**
 * FigureRepository - Menerapkan Single Responsibility Principle
 * Hanya bertanggung jawab untuk mengelola data tokoh
 */
class FigureRepository extends IRepository {
    #figures;

    constructor() {
        super();
        this.#figures = [];
    }

    /**
     * Load data dari data.js (embedded data)
     */
    loadData() {
        try {
            if (typeof FIGURES_DATA === 'undefined') {
                throw new Error('FIGURES_DATA is not defined. Make sure data.js is loaded.');
            }
            this.#figures = FIGURES_DATA.map(item => 
                new Figure(
                    item.id,
                    item.name,
                    item.biography,
                    item.achievements,
                    item.country,
                    item.era
                )
            );
            return this.#figures;
        } catch (error) {
            console.error('Error loading figures:', error);
            return [];
        }
    }

    /**
     * Get semua tokoh
     */
    getAll() {
        return [...this.#figures];
    }

    /**
     * Get tokoh berdasarkan ID
     */
    getById(id) {
        return this.#figures.find(figure => figure.getId() === id) || null;
    }

    /**
     * Search tokoh berdasarkan keyword
     */
    search(keyword) {
        if (!keyword || keyword.trim().length === 0) {
            return this.getAll();
        }
        return this.#figures.filter(figure => figure.search(keyword));
    }

    /**
     * Get tokoh berdasarkan negara
     */
    getByCountry(country) {
        return this.#figures.filter(
            figure => figure.getCountry().toLowerCase() === country.toLowerCase()
        );
    }
}

