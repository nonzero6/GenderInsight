# GenderInsight - Aplikasi Edukasi Kesetaraan Gender

Aplikasi edukasi interaktif yang bertujuan meningkatkan kesadaran masyarakat tentang pentingnya kesetaraan gender di berbagai aspek kehidupan. Dibangun menggunakan **konsep OOP** dan **prinsip SOLID** sehingga mudah dipelihara dan dikembangkan.

## Fitur Utama

1. **Daftar Artikel Edukasi** - Menampilkan artikel tentang kesetaraan gender dengan berbagai kategori
2. **Profil Tokoh Inspiratif** - Menampilkan biografi tokoh-tokoh yang berjuang untuk kesetaraan gender
3. **Kuis Edukasi** - Kuis interaktif untuk menguji pengetahuan tentang kesetaraan gender
4. **Pencarian** - Fitur pencarian untuk artikel dan tokoh
5. **Bookmark/Favorit** - Menyimpan artikel atau tokoh favorit menggunakan localStorage
6. **Filter Kategori** - Pilih kategori artikel untuk fokus belajar sesuai minat
7. **Dark Mode** - Toggle tema terang/gelap dengan preferensi tersimpan

## Struktur Proyek

```
genderinsight/
│
├── index.html              # Halaman utama (SPA)
├── style.css               # Styling responsif
├── README.md               # Dokumentasi proyek
├── UML_DIAGRAMS.md         # Diagram UML
├── IMPLEMENTATION_SUMMARY.md # Ringkasan implementasi
│
├── scripts/
│     ├── data.js          # Data embedded (articles, figures, quiz)
│     ├── content.js       # Base class Content (Abstract)
│     ├── article.js       # Class Article (extends Content)
│     ├── figure.js        # Class Figure (extends Content)
│     ├── quiz.js          # Class Quiz
│     ├── bookmarkManager.js # Class BookmarkManager
│     ├── repository.js    # Repository pattern (ArticleRepository, FigureRepository)
│     └── app.js           # Main application (SPA routing)
│
└── data/                   # (Opsional - data sudah di-embed di data.js)
      ├── articles.json    
      └── figures.json     
```

## Konsep OOP yang Diterapkan

### 1. Encapsulation
- Data private menggunakan `#` (private fields) dalam class
- Getter dan setter methods untuk akses data
- Validasi dalam setter methods

**Contoh:**
```javascript
class Content {
    #id;
    #title;
    
    getId() { return this.#id; }
    setTitle(title) { /* validation */ }
}
```

### 2. Inheritance
- Class `Content` sebagai base class (abstract)
- Class `Article` dan `Figure` mewarisi dari `Content`
- Method overriding untuk implementasi yang berbeda

**Contoh:**
```javascript
class Article extends Content {
    constructor(id, title, content, category, author) {
        super(id, title); // Memanggil constructor parent
    }
}
```

### 3. Polymorphism
- Method `render()` diimplementasikan berbeda di `Article` dan `Figure`
- Method `search()` memiliki implementasi berbeda sesuai class
- Liskov Substitution Principle: `Article` dan `Figure` dapat menggantikan `Content`

**Contoh:**
```javascript
// Article
render() { /* render artikel */ }

// Figure
render() { /* render tokoh */ }
```

### 4. Abstraction / Interface
- Class `Content` adalah abstract class (tidak bisa di-instantiate langsung)
- Interface `Searchable` (implemented oleh `Article` dan `Figure`)
- Interface `Favoritable` (implemented oleh `Article` dan `Figure`)

## Prinsip SOLID yang Diterapkan

### S - Single Responsibility Principle
Setiap class hanya memiliki satu tanggung jawab:
- `ArticleRepository` - hanya mengelola data artikel
- `FigureRepository` - hanya mengelola data tokoh
- `BookmarkManager` - hanya mengelola bookmark
- `Quiz` - hanya mengelola kuis

### O - Open/Closed Principle
- Aplikasi terbuka untuk ekstensi (menambah fitur baru) tanpa mengubah kode inti
- Repository pattern memungkinkan penambahan repository baru tanpa mengubah yang sudah ada

### L - Liskov Substitution Principle
- `Article` dan `Figure` dapat menggantikan `Content` tanpa merusak fungsi
- Semua subclass dapat digunakan sebagai instance parent class

### I - Interface Segregation Principle
- Interface dipisah sesuai kebutuhan:
  - `Searchable` - untuk class yang bisa dicari
  - `Favoritable` - untuk class yang bisa di-bookmark
- Class tidak dipaksa mengimplementasikan method yang tidak diperlukan

### D - Dependency Inversion Principle
- Komponen utama bergantung pada abstraksi (`IRepository`), bukan implementasi konkret
- Repository pattern menggunakan interface untuk dependency injection

## Cara Menjalankan

### Cara Paling Sederhana
**Buka file `index.html` langsung di browser!** 

Tidak perlu install apapun, tidak perlu server, tidak perlu npm. Cukup double-click `index.html` atau drag & drop ke browser.

### Catatan Browser
Aplikasi menggunakan fitur JavaScript modern (ES2022 - private fields `#`). Pastikan menggunakan browser modern:
- Chrome 84+
- Firefox 90+
- Safari 14.1+
- Edge 84+

### Alternatif: Local Server (Opsional)
Jika ingin menggunakan local server (tidak wajib):
```bash
# Menggunakan Python
python -m http.server 8000

# Menggunakan Node.js (http-server)
npx http-server
```

## Responsive Design

Aplikasi dirancang responsif untuk berbagai ukuran layar:
- **Desktop**: Layout grid dengan multiple columns
- **Tablet**: Layout grid dengan 2 columns
- **Mobile**: Single column layout dengan hamburger menu

## Testing

Aplikasi ini menggunakan **pure vanilla JavaScript** tanpa testing framework. Untuk testing manual:

1. **Encapsulation**: Test getter/setter dan validasi di browser console
2. **Inheritance**: Verifikasi `Article` dan `Figure` adalah instance of `Content`
3. **Polymorphism**: Test method `render()` dan `search()` yang berbeda per class
4. **Search**: Test pencarian artikel dan tokoh
5. **Bookmark**: Test bookmark functionality dengan localStorage
6. **Quiz**: Test kuis dengan scoring dan navigation
7. **Repository**: Test repository pattern dengan data yang di-embed

## Diagram UML

Lihat file `UML_DIAGRAMS.md` untuk diagram lengkap:
- Use Case Diagram
- Class Diagram
- Activity Diagram

## Teknologi yang Digunakan

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan responsive design
- **JavaScript (ES2022)** - OOP dan SOLID implementation (murni vanilla JS)
- **localStorage** - Persistensi data bookmark

**Tidak menggunakan:**
- Node.js / npm
- Bundler (Webpack, Vite, dll)
- Babel / Transpiler
- Library pihak ketiga
- Framework (React, Vue, dll)

## Catatan Penting

1. **Abstract Class**: `Content` tidak bisa di-instantiate langsung, harus melalui subclass
2. **Private Fields**: Menggunakan `#` untuk private properties (ES2022) - memerlukan browser modern
3. **SPA**: Single Page Application - semua navigasi dilakukan tanpa reload halaman
4. **localStorage**: Bookmark disimpan di browser localStorage
5. **No Server Required**: Data di-embed langsung di `data.js`, tidak perlu server untuk fetch JSON
6. **Pure Vanilla JS**: Tidak ada dependencies, bisa dibuka langsung di browser
7. **Dark Mode Persisten**: Preferensi tema disimpan di `localStorage` agar konsisten saat reload

## Fitur yang Bisa Dikembangkan

- [ ] Filter artikel berdasarkan kategori
- [ ] Pagination untuk artikel dan tokoh
- [ ] Export bookmark ke file
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Backend API integration



