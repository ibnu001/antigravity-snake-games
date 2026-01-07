# 🐍 Snake Lucu! - AI-Powered Snake Game

Game Snake klasik dengan tampilan modern dan **Bot AI yang bisa mencapai Perfect Score!**

![Snake Game](https://img.shields.io/badge/Game-Snake-green)
![Made with AI](https://img.shields.io/badge/Made%20with-Antigravity%20%2B%20Claude%20Opus%204.5-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Fitur

- 🎮 **Gameplay Klasik** - Kontrol dengan tombol panah
- 🎨 **Visual Modern** - Gradien, animasi, dan efek partikel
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

## 🚀 Cara Main (Demo Langsung)

Tidak perlu download! Kamu bisa langsung mencoba game ini melalui browser:

1. **Buka Link Game:** Klik [**Snake**](https://ibnu001.github.io/antigravity-snake/)
2. **Persiapan:** Setelah halaman terbuka, tekan tombol **Mulai! 🚀** atau pilih tingkat kesulitan Bot yang tersedia.
3. **Kontrol Manual:** Gunakan tombol panah pada keyboard (**⬆️ ⬇️ ⬅️ ➡️**) untuk mengarahkan ular.
4. **Mode AI:** Penasaran melihat komputer bermain? Klik tombol **🤖 Bot Mode** dan saksikan AI mencoba memecahkan rekor tertinggi!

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
