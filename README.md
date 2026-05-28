# Syed Umair Bin Qaisar — Web Resume

A professional web resume built with **React + TypeScript + Tailwind CSS**, deployed on **GitHub Pages**.

## 🚀 Live Demo

👉 [https://umairbinqaisar.github.io/resume](https://umairbinqaisar.github.io/resume)

## 🛠 Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v4**
- **lucide-react** (icons)
- **gh-pages** (deployment)

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx        # Name, title, contact links
│   ├── Summary.tsx       # Professional summary section
│   ├── TechStack.tsx     # Tech stack grid with categories
│   ├── Experience.tsx    # Work experience cards
│   ├── Education.tsx     # Education section
│   ├── SectionTitle.tsx  # Reusable section heading
│   └── Footer.tsx        # Footer
├── data/
│   └── resumeData.ts     # ✏️ All resume data lives here
├── App.tsx
└── index.css
```

## 💻 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🌐 Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the project and pushes the `dist` folder to the `gh-pages` branch of your repo.

> Make sure your GitHub repo is named `resume` and GitHub Pages is enabled on the `gh-pages` branch.

## ✏️ Editing Content

All resume data is in **`src/data/resumeData.ts`**. Edit that single file to update any section.
