<div align="center">

# 🥡 Pantry Sort

### A cozy bento food matching & sorting puzzle. No ads, no installs, no nonsense.

[![Play now](https://img.shields.io/badge/Play%20now-mcsilvermask.github.io-ff69b4?style=for-the-badge&logo=githubpages&logoColor=white)](https://mcsilvermask.github.io/Pantry-Sort/)

[![Status](https://img.shields.io/badge/status-stable-brightgreen?style=for-the-badge)](#)
[![Version](https://img.shields.io/badge/version-0.1.0-blue?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-orange?style=for-the-badge)](LICENSE)
[![Made with](https://img.shields.io/badge/made%20with-HTML%20%2B%20JS-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Dependencies](https://img.shields.io/badge/dependencies-none-success?style=for-the-badge)](#)
[![Levels](https://img.shields.io/badge/story%20levels-100-9cf?style=for-the-badge)](#)

</div>

---

## 🍱 What is it?

A tiny browser puzzle about tidying a pantry. Bento boxes and food tiles stack up on the shelves, you sort them into matching groups, and every order you finish makes the kitchen a bit calmer. It is one self contained HTML page, because the ads in the "similar" games were driving me up the wall.

## ▶️ Play

- **Online:** [mcsilvermask.github.io/Pantry-Sort](https://mcsilvermask.github.io/Pantry-Sort/)
- **Offline:** download the repo and open `index.html`, or open `pansort.html` directly. Nothing to build, nothing to install.

## 🎮 How to play

1. Pick **Story** for the 100 level run, or **Endless** to chase a best score.
2. Each shelf holds a group of food tiles, with the next group previewed underneath.
3. Move tiles between shelves until each shelf holds a matching set and the orders on top are filled.
4. Stuck? Every level gives you **3 undos** and **3 shuffles**, plus a restart.
5. Clear the level's orders before you run out of moves.

## ✨ Features

- 🥡 **Story mode:** 100 levels, starting at Morning Bakery.
- ♾️ **Endless mode:** keeps going and remembers your best score.
- 🎨 **5 themes:** Sunlit Bakery, Evening Bistro, Neon Retro, Wholesome Food, Meowtastic.
- 🗂️ **Shelf layouts:** 1, 2, 3 or 4 columns, or adaptive to your screen.
- 🔊 **Sound effects:** cozy pops, bento lid snaps and sparkle chimes, with a mute toggle.
- 💾 **Auto save:** progress kept in browser localStorage, plus copy and load save codes to move between devices.
- 📱 **Works anywhere:** desktop, tablet or phone, mouse or touch.

## 🧰 Tech

Plain HTML, CSS and JavaScript in a few files. No frameworks, no bundler, no dependencies, no tracking. Save data lives in the browser's `localStorage`.

| File | What it is |
| --- | --- |
| `pansort.html` | The game itself, self contained. |
| `index.html` | Tiny redirect to `pansort.html`, so the GitHub Pages link just works. |
| `themes.js` | Theme definitions. |
| `food_base.js` | Food and bento tile data. |
| `LICENSE` | PolyForm Noncommercial License 1.0.0. |

## 📄 License

Released under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/). Personal and noncommercial use is welcome. Commercial use is not allowed.

> Required Notice: Copyright 2026 Silver Mask

---

<div align="center">

Made with way too much love for tiny food, and zero patience for ads. 🍙

</div>
