/**
 * Class BookmarkManager - Mengelola bookmark/favorit
 * Menerapkan prinsip SOLID: Single Responsibility Principle
 * Menggunakan localStorage untuk persistensi data
 */
class BookmarkManager {
    #storageKey;
    #bookmarks;

    constructor(storageKey = 'genderinsight_bookmarks') {
        this.#storageKey = storageKey;
        this.#bookmarks = this.#loadFromStorage();
    }

    /**
     * Load bookmarks dari localStorage
     */
    #loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.#storageKey);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading bookmarks from storage:', error);
            return [];
        }
    }

    /**
     * Save bookmarks ke localStorage
     */
    #saveToStorage() {
        try {
            localStorage.setItem(this.#storageKey, JSON.stringify(this.#bookmarks));
        } catch (error) {
            console.error('Error saving bookmarks to storage:', error);
        }
    }

    /**
     * Tambah bookmark
     */
    addBookmark(item) {
        if (!item || !item.id || !item.type) {
            throw new Error("Invalid bookmark item. Must have id and type");
        }

        // Cek apakah sudah ada
        if (this.isBookmarked(item.id, item.type)) {
            return false;
        }

        const bookmark = {
            id: item.id,
            type: item.type,
            title: item.title || '',
            description: item.description || '',
            category: item.category || '',
            country: item.country || '',
            addedAt: new Date().toISOString()
        };

        this.#bookmarks.push(bookmark);
        this.#saveToStorage();
        return true;
    }

    /**
     * Hapus bookmark
     */
    removeBookmark(id, type) {
        const index = this.#bookmarks.findIndex(
            bookmark => bookmark.id === id && bookmark.type === type
        );

        if (index !== -1) {
            this.#bookmarks.splice(index, 1);
            this.#saveToStorage();
            return true;
        }
        return false;
    }

    /**
     * Cek apakah item sudah di-bookmark
     */
    isBookmarked(id, type) {
        return this.#bookmarks.some(
            bookmark => bookmark.id === id && bookmark.type === type
        );
    }

    /**
     * Toggle bookmark (tambah jika belum ada, hapus jika sudah ada)
     */
    toggleBookmark(item) {
        if (this.isBookmarked(item.id, item.type)) {
            return this.removeBookmark(item.id, item.type);
        } else {
            return this.addBookmark(item);
        }
    }

    /**
     * Get semua bookmarks
     */
    getAllBookmarks() {
        return [...this.#bookmarks];
    }

    /**
     * Get bookmarks berdasarkan type
     */
    getBookmarksByType(type) {
        return this.#bookmarks.filter(bookmark => bookmark.type === type);
    }

    /**
     * Clear semua bookmarks
     */
    clearAll() {
        this.#bookmarks = [];
        this.#saveToStorage();
    }

    /**
     * Get jumlah bookmark
     */
    getCount() {
        return this.#bookmarks.length;
    }
}

