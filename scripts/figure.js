/**
 * Class Figure - Mewarisi dari Content
 * Menerapkan prinsip OOP: Inheritance dan Polymorphism
 * Menerapkan interface Searchable dan Favoritable
 */
class Figure extends Content {
    #biography;
    #achievements;
    #country;
    #era;

    constructor(id, name, biography, achievements, country, era) {
        super(id, name); // Inheritance: memanggil constructor parent class
        this.#biography = biography;
        this.#achievements = achievements;
        this.#country = country;
        this.#era = era;
    }

    // Getter methods (Encapsulation)
    getBiography() {
        return this.#biography;
    }

    getAchievements() {
        return this.#achievements;
    }

    getCountry() {
        return this.#country;
    }

    getEra() {
        return this.#era;
    }

    // Setter methods (Encapsulation)
    setBiography(biography) {
        if (typeof biography === 'string' && biography.trim().length > 0) {
            this.#biography = biography;
        } else {
            throw new Error("Biography must be a non-empty string");
        }
    }

    setAchievements(achievements) {
        this.#achievements = achievements;
    }

    setCountry(country) {
        this.#country = country;
    }

    setEra(era) {
        this.#era = era;
    }

    /**
     * Polymorphism: Implementasi method render() yang berbeda dari parent class
     */
    render() {
        const figureElement = document.createElement('div');
        figureElement.className = 'content-item';
        figureElement.dataset.id = this.getId();
        figureElement.dataset.type = 'figure';

        figureElement.innerHTML = `
            <button class="bookmark-btn" data-id="${this.getId()}" data-type="figure" aria-label="Bookmark">
                <span class="bookmark-icon">☆</span>
            </button>
            <h3>${this.getTitle()}</h3>
            <p class="description"><strong>Negara:</strong> ${this.#country} | <strong>Era:</strong> ${this.#era}</p>
            <p class="description">${this.#biography.substring(0, 150)}...</p>
            <div class="actions">
                <button class="btn-primary read-more-btn" data-id="${this.getId()}">Baca Selengkapnya</button>
            </div>
        `;

        return figureElement;
    }

    /**
     * Render detail lengkap tokoh
     */
    renderDetail() {
        const detailElement = document.createElement('div');
        detailElement.className = 'figure-detail';
        detailElement.innerHTML = `
            <button class="bookmark-btn" data-id="${this.getId()}" data-type="figure" aria-label="Bookmark">
                <span class="bookmark-icon">☆</span>
            </button>
            <h2>${this.getTitle()}</h2>
            <p class="meta-info"><strong>Negara:</strong> ${this.#country} | <strong>Era:</strong> ${this.#era}</p>
            <div class="biography">
                <h3>Biografi</h3>
                <p>${this.#biography}</p>
            </div>
            <div class="achievements">
                <h3>Pencapaian</h3>
                <p>${this.#achievements}</p>
            </div>
            <button class="btn-secondary back-btn">Kembali</button>
        `;
        return detailElement;
    }

    /**
     * Implementasi interface Searchable
     * Mencari keyword dalam name, biography, achievements, atau country
     */
    search(keyword) {
        const searchText = keyword.toLowerCase();
        return (
            this.getTitle().toLowerCase().includes(searchText) ||
            this.#biography.toLowerCase().includes(searchText) ||
            this.#achievements.toLowerCase().includes(searchText) ||
            this.#country.toLowerCase().includes(searchText)
        );
    }

    /**
     * Implementasi interface Favoritable
     */
    getFavoriteData() {
        return {
            id: this.getId(),
            type: 'figure',
            title: this.getTitle(),
            country: this.#country,
            description: this.#biography.substring(0, 150) + '...'
        };
    }

    /**
     * Implementasi method getDetails dari parent class
     */
    getDetails() {
        return {
            id: this.getId(),
            name: this.getTitle(),
            biography: this.#biography,
            achievements: this.#achievements,
            country: this.#country,
            era: this.#era,
            createdAt: this.getCreatedAt()
        };
    }
}

