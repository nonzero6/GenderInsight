/**
 * Base Class Content - Menggunakan Encapsulation
 * Menerapkan prinsip OOP: Encapsulation dengan private properties dan getter/setter
 */
class Content {
    #id;
    #title;
    #createdAt;

    constructor(id, title) {
        if (this.constructor === Content) {
            throw new Error("Content is an abstract class and cannot be instantiated directly");
        }
        this.#id = id;
        this.#title = title;
        this.#createdAt = new Date();
    }

    // Getter methods (Encapsulation)
    getId() {
        return this.#id;
    }

    getTitle() {
        return this.#title;
    }

    getCreatedAt() {
        return this.#createdAt;
    }

    // Setter methods (Encapsulation)
    setTitle(title) {
        if (typeof title === 'string' && title.trim().length > 0) {
            this.#title = title;
        } else {
            throw new Error("Title must be a non-empty string");
        }
    }

    /**
     * Abstract method - harus diimplementasikan oleh subclass
     * Menerapkan prinsip OOP: Abstraction
     */
    render() {
        throw new Error("Method 'render()' must be implemented by subclass");
    }

    /**
     * Abstract method untuk mendapatkan detail konten
     */
    getDetails() {
        throw new Error("Method 'getDetails()' must be implemented by subclass");
    }
}

