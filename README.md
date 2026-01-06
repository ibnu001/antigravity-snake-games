# 🐍 Snake Lucu! - AI-Powered Snake Game

Game Snake klasik dengan tampilan modern dan **Bot AI yang bisa mencapai Perfect Score!**

![Snake Game](https://img.shields.io/badge/Game-Snake-green)
![Made with AI](https://img.shields.io/badge/Made%20with-Antigravity%20%2B%20Claude%20Opus%204.5-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Fitur

- 🎮 **Gameplay Klasik** - Kontrol dengan tombol panah
- 🎨 **Visual Modern** - Gradien, animasi, dan efek partikel
- 📱 **Responsive** - Mendukung desktop & mobile
- 🤖 **Bot AI dengan 4 Level:**

| Level | Strategi | Target Skor |
|-------|----------|-------------|
| 🐣 Beginner | Random, sering mati | ~50 |
| 🎯 Mediocre | Seimbang | ~150 |
| 🧠 Expert | Hamiltonian + shortcut | ~400+ |
| 👑 **God Mode** | **STRICT Hamiltonian** | **3970 (PERFECT!)** |

## 🎯 Perfect Score

- Grid: 20 × 20 = 400 cells
- Ular awal: 3 cells  
- Makanan maksimal: 397
- **Perfect Score: 397 × 10 = 3970** 🏆

God Mode menggunakan **Hamiltonian Cycle** - jalur yang melewati setiap cell tepat satu kali dan kembali ke awal, menjamin 100% perfect score!

## 🚀 Cara Main

1. Buka `index.html` di browser
2. Tekan **Mulai! 🚀** atau pilih level bot
3. Gunakan ⬆️⬇️⬅️➡️ untuk kontrol manual
4. Atau klik **🤖 Bot Mode** untuk melihat AI bermain

## 📁 Struktur File

```
snake-games/
├── index.html   # Halaman utama
├── style.css    # Styling & animasi
├── game.js      # Logic game
├── bot.js       # AI Bot dengan 4 level
└── README.md    # Dokumentasi
```

## 🤖 Dibuat dengan AI

Game ini sepenuhnya dibuat menggunakan:

- **[Antigravity](https://deepmind.google/)** - AI Coding Assistant by Google DeepMind
- **Claude Opus 4.5 (Thinking)** - Large Language Model by Anthropic

Dari desain UI, game logic, hingga algoritma Hamiltonian Cycle untuk perfect score - semua dikembangkan melalui pair programming dengan AI! 🚀

## 📜 License

MIT License - Bebas digunakan dan dimodifikasi.

---

*Made with 💚 by AI + Human collaboration*
