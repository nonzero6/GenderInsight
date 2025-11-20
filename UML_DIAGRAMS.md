# Diagram UML - GenderInsight

Dokumentasi diagram UML untuk aplikasi GenderInsight.

## 1. Use Case Diagram

```
                    GenderInsight Application
                            |
        ┌───────────────────┼───────────────────┐
        |                   |                   |
    [User]            [Admin]            [System]
        |                   |                   |
        ├─ Baca Artikel     |                   |
        ├─ Cari Artikel     |                   |
        ├─ Baca Profil Tokoh|                   |
        ├─ Cari Tokoh       |                   |
        ├─ Ikuti Kuis       |                   |
        ├─ Bookmark Artikel |                   |
        ├─ Bookmark Tokoh   |                   |
        └─ Lihat Bookmark   |                   |
                            |                   |
                            ├─ Kelola Data      |
                            └─ Update Konten    |
                                                |
                                                ├─ Load Data
                                                ├─ Save Bookmark
                                                └─ Render UI
```

**Aktor:**
- **User**: Pengguna aplikasi yang membaca konten, mengikuti kuis, dan menggunakan bookmark
- **Admin**: (Opsional) Admin yang mengelola data
- **System**: Sistem yang menangani load data, save bookmark, dan render UI

**Use Cases:**
1. Baca Artikel
2. Cari Artikel
3. Baca Profil Tokoh
4. Cari Tokoh
5. Ikuti Kuis
6. Bookmark Artikel
7. Bookmark Tokoh
8. Lihat Bookmark
9. Kelola Data (Admin)
10. Update Konten (Admin)

---

## 2. Class Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Content (Abstract)                    │
├─────────────────────────────────────────────────────────────┤
│ - #id: number (private)                                      │
│ - #title: string (private)                                   │
│ - #createdAt: Date (private)                                │
├─────────────────────────────────────────────────────────────┤
│ + getId(): number                                           │
│ + getTitle(): string                                         │
│ + getCreatedAt(): Date                                      │
│ + setTitle(title: string): void                              │
│ + render(): HTMLElement (abstract)                          │
│ + getDetails(): object (abstract)                           │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
                ┌─────────────┴─────────────┐
                │                           │
┌───────────────┴──────────┐  ┌────────────┴──────────────┐
│        Article            │  │         Figure            │
├───────────────────────────┤  ├───────────────────────────┤
│ - #content: string        │  │ - #biography: string      │
│ - #category: string       │  │ - #achievements: string   │
│ - #author: string         │  │ - #country: string        │
├───────────────────────────┤  │ - #era: string            │
│ + getContent(): string    │  ├───────────────────────────┤
│ + getCategory(): string   │  │ + getBiography(): string  │
│ + getAuthor(): string     │  │ + getAchievements(): string│
│ + setContent(): void      │  │ + getCountry(): string    │
│ + render(): HTMLElement   │  │ + getEra(): string        │
│ + renderDetail(): Element │  │ + setBiography(): void    │
│ + search(keyword): bool   │  │ + render(): HTMLElement   │
│ + getFavoriteData(): obj  │  │ + renderDetail(): Element │
│ + getDetails(): object    │  │ + search(keyword): bool   │
└───────────────────────────┘  │ + getFavoriteData(): obj  │
                               │ + getDetails(): object    │
                               └───────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                         Quiz                                 │
├─────────────────────────────────────────────────────────────┤
│ - #questions: Array (private)                               │
│ - #currentQuestionIndex: number (private)                   │
│ - #userAnswers: Array (private)                            │
│ - #score: number (private)                                 │
├─────────────────────────────────────────────────────────────┤
│ + getCurrentQuestion(): object                              │
│ + getTotalQuestions(): number                              │
│ + getCurrentQuestionIndex(): number                        │
│ + getScore(): number                                       │
│ + answerQuestion(index): object                            │
│ + nextQuestion(): boolean                                  │
│ + previousQuestion(): boolean                               │
│ + reset(): void                                            │
│ + isComplete(): boolean                                    │
│ + renderQuestion(): HTMLElement                            │
│ + renderResult(): HTMLElement                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    BookmarkManager                          │
├─────────────────────────────────────────────────────────────┤
│ - #storageKey: string (private)                            │
│ - #bookmarks: Array (private)                              │
├─────────────────────────────────────────────────────────────┤
│ - #loadFromStorage(): Array                                │
│ - #saveToStorage(): void                                   │
│ + addBookmark(item): boolean                               │
│ + removeBookmark(id, type): boolean                        │
│ + isBookmarked(id, type): boolean                          │
│ + toggleBookmark(item): boolean                            │
│ + getAllBookmarks(): Array                                 │
│ + getBookmarksByType(type): Array                          │
│ + clearAll(): void                                         │
│ + getCount(): number                                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    IRepository (Interface)                  │
├─────────────────────────────────────────────────────────────┤
│ + getAll(): Array                                          │
│ + getById(id): object                                      │
│ + search(keyword): Array                                   │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
                ┌─────────────┴─────────────┐
                │                           │
┌───────────────┴──────────┐  ┌────────────┴──────────────┐
│   ArticleRepository      │  │    FigureRepository       │
├───────────────────────────┤  ├───────────────────────────┤
│ - #articles: Array        │  │ - #figures: Array         │
│ - #dataUrl: string        │  │ - #dataUrl: string        │
├───────────────────────────┤  ├───────────────────────────┤
│ + loadData(): Promise     │  │ + loadData(): Promise     │
│ + getAll(): Array         │  │ + getAll(): Array         │
│ + getById(id): Article    │  │ + getById(id): Figure     │
│ + search(keyword): Array  │  │ + search(keyword): Array  │
│ + getByCategory(): Array  │  │ + getByCountry(): Array   │
└───────────────────────────┘  └───────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   GenderInsightApp                          │
├─────────────────────────────────────────────────────────────┤
│ - #articleRepository: ArticleRepository (private)          │
│ - #figureRepository: FigureRepository (private)            │
│ - #bookmarkManager: BookmarkManager (private)              │
│ - #currentPage: string (private)                           │
│ - #currentDetail: object (private)                         │
├─────────────────────────────────────────────────────────────┤
│ + init(): Promise                                          │
│ - #setupNavigation(): void                                 │
│ - #setupSearch(): void                                     │
│ - #setupBookmark(): void                                   │
│ - #setupQuiz(): void                                       │
│ - #renderPage(page): void                                  │
│ - #renderArticles(keyword): void                           │
│ - #renderFigures(keyword): void                            │
│ - #renderBookmarks(): void                                 │
│ - #renderQuizStart(): void                                 │
│ - #startQuiz(): void                                       │
└─────────────────────────────────────────────────────────────┘
```

**Relasi:**
- `Article` dan `Figure` **extends** `Content` (Inheritance)
- `ArticleRepository` dan `FigureRepository` **implements** `IRepository` (Interface)
- `GenderInsightApp` **uses** `ArticleRepository`, `FigureRepository`, `BookmarkManager`, `Quiz` (Composition)
- `Article` dan `Figure` **implements** `Searchable` dan `Favoritable` (Interface - implicit)

---

## 3. Activity Diagram

### 3.1 Alur Membaca Artikel dan Bookmark

```
[Start] → [Buka Halaman Artikel] → [Tampilkan Daftar Artikel]
    │
    ├─→ [Klik "Baca Selengkapnya"] → [Tampilkan Detail Artikel]
    │                                      │
    │                                      ├─→ [Klik Bookmark] → [Simpan ke localStorage]
    │                                      │                        │
    │                                      │                        └─→ [Update Icon Bookmark]
    │                                      │
    │                                      └─→ [Klik "Kembali"] → [Kembali ke Daftar]
    │
    └─→ [Gunakan Search] → [Filter Artikel] → [Tampilkan Hasil]
```

### 3.2 Alur Mengikuti Kuis

```
[Start] → [Buka Halaman Kuis] → [Klik "Mulai Kuis"]
    │
    ├─→ [Tampilkan Pertanyaan 1] → [Pilih Jawaban] → [Klik "Selanjutnya"]
    │                                                      │
    ├─→ [Tampilkan Pertanyaan 2] → [Pilih Jawaban] → [Klik "Selanjutnya"]
    │                                                      │
    ├─→ [Tampilkan Pertanyaan N] → [Pilih Jawaban] → [Klik "Selesai"]
    │                                                      │
    └─→ [Tampilkan Hasil] → [Tampilkan Score] → [Klik "Ulangi Kuis"] → [Kembali ke Start]
```

### 3.3 Alur Bookmark Management

```
[Start] → [Buka Artikel/Tokoh] → [Klik Icon Bookmark]
    │
    ├─→ [Cek Status Bookmark]
    │      │
    │      ├─→ [Belum Bookmark] → [Tambah ke BookmarkManager] → [Simpan ke localStorage] → [Update Icon ★]
    │      │
    │      └─→ [Sudah Bookmark] → [Hapus dari BookmarkManager] → [Update localStorage] → [Update Icon ☆]
    │
    └─→ [Buka Halaman Bookmark] → [Tampilkan Semua Bookmark] → [Klik Icon Bookmark] → [Hapus Bookmark]
```

### 3.4 Alur Pencarian

```
[Start] → [Buka Halaman Artikel/Tokoh] → [Input Keyword di Search Box]
    │
    ├─→ [Klik "Cari" atau Tekan Enter] → [Panggil Repository.search(keyword)]
    │                                         │
    │                                         ├─→ [Article/Figure.search(keyword)]
    │                                         │      │
    │                                         │      └─→ [Cek: title, content/biography, category/country]
    │                                         │             │
    │                                         │             └─→ [Return: true/false]
    │                                         │
    │                                         └─→ [Filter Array] → [Tampilkan Hasil]
    │
    └─→ [Keyword Kosong] → [Tampilkan Semua Data]
```

---

## 4. Sequence Diagram

### 4.1 Sequence: Load dan Render Artikel

```
User          App          ArticleRepository    Article        DOM
 │             │                    │              │            │
 │──init()────>│                    │              │            │
 │             │──loadData()───────>│              │            │
 │             │                    │──fetch()────>│            │
 │             │                    │<─JSON────────│            │
 │             │                    │──new Article()───────────>│
 │             │<─articles[]────────│              │            │
 │             │──renderArticles()─>│              │            │
 │             │                    │──getAll()───>│            │
 │             │<─articles[]────────│              │            │
 │             │                    │              │──render()─>│
 │             │<─HTMLElement──────│              │            │
 │             │──appendChild()───────────────────────────────>│
 │<─UI─────────│                    │              │            │
```

### 4.2 Sequence: Bookmark Artikel

```
User          App          BookmarkManager    Article      localStorage
 │             │                  │              │              │
 │──click─────>│                  │              │              │
 │             │──getById()────────────────────>│              │
 │             │<─article─────────│              │              │
 │             │──getFavoriteData()─────────────>│              │
 │             │<─item────────────│              │              │
 │             │──toggleBookmark()──────────────>│              │
 │             │                  │──isBookmarked()─────────────>│
 │             │                  │<─false───────│              │
 │             │                  │──addBookmark()──────────────>│
 │             │                  │──saveToStorage()────────────>│
 │             │                  │                              │──setItem()
 │             │<─true────────────│                              │
 │             │──updateBookmarkButtons()───────────────────────>│
 │<─UI Updated──│                  │              │              │
```

---

## 5. State Diagram

### 5.1 State: Quiz

```
[Not Started] ──startQuiz()──> [Question 1] ──answer()──> [Answered 1]
                                                              │
                                                              ├─nextQuestion()──> [Question 2]
                                                              │
                                                              └─submit()──> [Completed]
                                                                              │
                                                                              └─restart()──> [Not Started]
```

### 5.2 State: Bookmark

```
[Not Bookmarked] ──addBookmark()──> [Bookmarked]
        ▲                                │
        │                                │
        └────────removeBookmark()────────┘
```

---

## Catatan Implementasi

1. **Abstract Class**: `Content` tidak bisa di-instantiate langsung
2. **Interface**: `Searchable` dan `Favoritable` diimplementasikan secara implicit (tidak ada interface keyword di JavaScript)
3. **Repository Pattern**: Menggunakan `IRepository` sebagai interface untuk dependency inversion
4. **Encapsulation**: Semua private fields menggunakan `#` (ES2022)
5. **Polymorphism**: Method `render()` dan `search()` diimplementasikan berbeda di setiap subclass

---

**Diagram ini dapat digunakan untuk:**
- Dokumentasi proyek
- Presentasi
- Onboarding developer baru
- Perencanaan pengembangan fitur baru

