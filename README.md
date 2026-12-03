# ❌⭕ Tic Tac Toe 

Game Tic Tac Toe sederhana berbasis web yang dibuat dengan **HTML, CSS, dan JavaScript murni**, tanpa library tambahan. Bisa dimainkan berdua atau melawan komputer.

🎮 **Demo:** [https://<username>.github.io/tictactoe-web/](https://tictactoe-snowy-beta.vercel.app)

## ✨ Fitur

- Mode **2 pemain** atau **lawan komputer**
- AI sederhana: menang jika bisa → blok lawan → ambil tengah → langkah acak
- Tombol **Undo** untuk membatalkan langkah (konsep stack)
- **Papan skor** untuk X, O, dan seri
- Highlight garis kemenangan
- Tampilan responsif di HP dan laptop

## 🧠 Konsep yang Dipakai

| Konsep | Dipakai untuk |
|---|---|
| Array | Papan permainan dan kombinasi kemenangan |
| Function | Pemisahan logika game |
| `if else` dan loop | Alur permainan dan pengecekan pemenang |
| Stack | Riwayat langkah untuk fitur undo |
| DOM Manipulation | Membuat papan dan memperbarui tampilan |

## 🚀 Cara Menjalankan

1. Clone repository ini:
   ```bash
   git clone https://github.com/<username>/tictactoe-web.git
   ```
2. Masuk ke folder project:
   ```bash
   cd tictactoe-web
   ```
3. Buka `index.html` di browser, atau jalankan dengan **Live Server** di VS Code.

## 🎯 Cara Bermain

1. Pilih mode: **2 Pemain** atau **Lawan Komputer**.
2. Klik kotak kosong untuk menaruh X atau O.
3. Susun 3 simbol sejajar (horizontal, vertikal, atau diagonal) untuk menang.
4. Klik **Undo** untuk membatalkan langkah, atau **Main Lagi** untuk mengulang.

## 📁 Struktur Folder

```
tictactoe-web/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🛠️ Teknologi

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🗺️ Rencana Pengembangan

- [ ] AI tak terkalahkan (Minimax)
- [ ] Fitur redo
- [ ] Ukuran papan 4x4 dan 5x5
- [ ] Efek suara dan animasi

