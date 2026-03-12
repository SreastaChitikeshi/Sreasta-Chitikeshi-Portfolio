# Chitikeshi Sreasta - Developer Portfolio

A modern, production-ready developer portfolio built with React, TailwindCSS, Framer Motion, and Three.js.

## Tech Stack
- **React (Vite Base)**: Fast modern framework.
- **TailwindCSS**: Utility-first CSS framework for rapid UI development.
- **Framer Motion**: Powerful animation library for scroll and hover effects.
- **Three.js & React Three Fiber**: For the interactive 3D starry background.
- **Lucide React**: For beautiful SVG icons.

## Prerequisites
Since Node.js and npm are required to run this project, make sure you have installed them first:
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Follow the installer instructions (which will also install `npm`).

## Installation Steps
1. Open your terminal or command prompt in this `portfolio.new` directory.
2. Install all required dependencies:
   ```bash
   npm install
   ```

## Running the Project Locally
Start the local development server:
```bash
npm run dev
```
Open the provided local URL (usually `http://localhost:5173`) in your browser to view your portfolio!

## Missing Data Notice
Placeholders have been used for your:
- Profile Photo in the `Hero.jsx` section
- Projects in the `Projects.jsx` section
- Experience details in the `Experience.jsx` section
- Education and Achievements in `Education.jsx` section

You can easily swap out these placeholders with your actual data by navigating into `src/sections/` and editing the respective `.jsx` files.

## Deployment (Vercel / Netlify)
This project is fully ready for deployment.

### Vercel
1. Create an account on [Vercel](https://vercel.com/) and connect your GitHub.
2. Push this folder to a new GitHub repository.
3. On Vercel, click "Add New Project" and import your repository.
4. Vercel will automatically detect Vite and set the build command to `npm run build` and the output directory to `dist`.
5. Click **Deploy**.

### Netlify
1. Create an account on [Netlify](https://netlify.com/) and connect your GitHub.
2. Click "Add new site" -> "Import an existing project" -> GitHub.
3. Select your repository.
4. Set Build command to `npm run build` and Publish directory to `dist`.
5. Click **Deploy site**.
