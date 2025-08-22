# Cyber Security Team Builder

A React + Vite project where you can build your own cyber security expert team while staying under a given budget.

---

## Features
- 📋 Fetches expert data from `experts.json` (inside `public/`).
- 🎴 Stylish expert cards with silver background, yellowish glow, and hover zoom animations.
- 🖼️ Each expert card shows name, designation, address, age, and salary.
- ➕ Add experts to a sticky "Team Summary" cart on the right side.
- 🗑️ Remove experts with a trashcan icon.
- 💰 Tracks total experts and salaries, warns when the budget is exceeded.
- 🎨 Tailwind CSS design with black background, silver cards, and gold/green highlights.

---

## Tech Stack
- [Vite 6.x](https://vitejs.dev/)
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Heroicons](https://heroicons.com/) for icons

---

## Installation & Setup

1. Clone the repository:
```

git clone <your-repo-url>
cd <your-project-folder>

```

2. Install dependencies:
```

npm install

```

3. Start the development server:
```

npm run dev

```

4. Open your browser at:
```

[http://localhost:5173/](http://localhost:5173/)

```

---

## Project Structure
```

practice-30.5/
├── public/
│   └── experts.json        # Expert data
├── src/
│   ├── components/
│   │   ├── ExpertCard.jsx  # Expert card UI
│   │   └── Cart.jsx        # Cart / Team summary
│   ├── App.jsx             # Main app
│   └── index.css           # Tailwind setup
├── index.html
└── package.json

```

---

## Customization
- Change `public/experts.json` to add/remove experts.
- Update the `budget` variable in `App.jsx` to change budget limit.
- Tailwind classes can be modified for different theme colors.

---

## Credits
- Developed by MD.Tanbin Ali
- Icons by [Heroicons](https://heroicons.com/).

---
