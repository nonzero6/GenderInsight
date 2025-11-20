const ARTICLE_PLACEHOLDER_IMAGE = "https://placehold.co/600x400?text=GenderInsight";

/**
 * Class Article - Mewarisi dari Content
 * Menerapkan prinsip OOP: Inheritance dan Polymorphism
 * Menerapkan interface Searchable dan Favoritable
 */
class Article extends Content {
    #content;
    #category;
    #author;
    #image;

    constructor(id, title, content, category, author, image = ARTICLE_PLACEHOLDER_IMAGE) {
        super(id, title); // Inheritance: memanggil constructor parent class
        this.#content = content;
        this.#category = category;
        this.#author = author;
        this.#image = image || ARTICLE_PLACEHOLDER_IMAGE;
    }

    // Getter methods (Encapsulation)
    getContent() {
        return this.#content;
    }

    getCategory() {
        return this.#category;
    }

    getAuthor() {
        return this.#author;
    }

    getImage() {
        return this.#image;
    }

    // Setter methods (Encapsulation)
    setContent(content) {
        if (typeof content === 'string' && content.trim().length > 0) {
            this.#content = content;
        } else {
            throw new Error("Content must be a non-empty string");
        }
    }

    setCategory(category) {
        this.#category = category;
    }

    setAuthor(author) {
        this.#author = author;
    }

    setImage(image) {
        this.#image = image || ARTICLE_PLACEHOLDER_IMAGE;
    }

    /**
     * Polymorphism: Implementasi method render() yang berbeda dari parent class
     */
    render() {
        const articleElement = document.createElement('div');
        articleElement.className = 'content-item';
        articleElement.dataset.id = this.getId();
        articleElement.dataset.type = 'article';

        articleElement.innerHTML = `
            <button class="bookmark-btn" data-id="${this.getId()}" data-type="article" aria-label="Bookmark">
                <span class="bookmark-icon">☆</span>
            </button>
            <div class="article-image-wrapper">
                <img src="${this.#image}" alt="Ilustrasi ${this.getTitle()}" class="article-image" onerror="this.onerror=null;this.src='${ARTICLE_PLACEHOLDER_IMAGE}';">
            </div>
            <span class="category">${this.#category}</span>
            <h3>${this.getTitle()}</h3>
            <p class="description">${this.#content.substring(0, 150)}...</p>
            <div class="actions">
                <button class="btn-primary read-more-btn" data-id="${this.getId()}">Baca Selengkapnya</button>
            </div>
        `;

        return articleElement;
    }

    /**
     * Render detail lengkap artikel
     */
    renderDetail() {
        const detailElement = document.createElement('div');
        detailElement.className = 'article-detail';
        detailElement.innerHTML = `
            <button class="bookmark-btn" data-id="${this.getId()}" data-type="article" aria-label="Bookmark">
                <span class="bookmark-icon">☆</span>
            </button>
            <div class="article-image-wrapper detail-image">
                <img src="${this.#image}" alt="Ilustrasi ${this.getTitle()}" class="article-image" onerror="this.onerror=null;this.src='${ARTICLE_PLACEHOLDER_IMAGE}';">
            </div>
            <span class="category">${this.#category}</span>
            <h2>${this.getTitle()}</h2>
            <p class="author">Oleh: ${this.#author}</p>
            <div class="article-content">${this.#content}</div>
            <button class="btn-secondary back-btn">Kembali</button>
        `;
        return detailElement;
    }

    /**
     * Implementasi interface Searchable
     * Mencari keyword dalam title, content, category, atau author
     */
    search(keyword) {
        const searchText = keyword.toLowerCase();
        return (
            this.getTitle().toLowerCase().includes(searchText) ||
            this.#content.toLowerCase().includes(searchText) ||
            this.#category.toLowerCase().includes(searchText) ||
            this.#author.toLowerCase().includes(searchText)
        );
    }

    /**
     * Implementasi interface Favoritable
     */
    getFavoriteData() {
        return {
            id: this.getId(),
            type: 'article',
            title: this.getTitle(),
            category: this.#category,
            description: this.#content.substring(0, 150) + '...'
        };
    }

    /**
     * Implementasi method getDetails dari parent class
     */
    getDetails() {
        return {
            id: this.getId(),
            title: this.getTitle(),
            content: this.#content,
            category: this.#category,
            author: this.#author,
            image: this.#image,
            createdAt: this.getCreatedAt()
        };
    }
}

