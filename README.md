# Suvadip Mondal - Developer Portfolio

A modern, animated developer portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Dark theme with blue accents, glassmorphism effects, and smooth gradients
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **Animated UI**: Smooth animations powered by Framer Motion
- **GitHub Integration**: Projects are fetched dynamically from GitHub API
- **SEO Optimized**: Proper metadata for search engines
- **Fast Performance**: Built with Next.js for optimal loading speed

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons

## 🏗️ Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and Tailwind utilities
│   │   ├── layout.tsx       # Root layout with Navbar and Footer
│   │   └── page.tsx         # Main page with all sections
│   └── components/
│       ├── Navbar.tsx       # Sticky navigation bar
│       ├── Hero.tsx         # Hero section with intro
│       ├── About.tsx        # About me section
│       ├── Skills.tsx       # Skills showcase
│       ├── Projects.tsx     # GitHub projects (dynamic)
│       ├── Hobbies.tsx      # Hobbies section
│       ├── Resume.tsx       # Resume download section
│       ├── Contact.tsx      # Contact form and info
│       └── Footer.tsx       # Footer with social links
├── public/
│   └── resume.pdf           # Your resume file (add this)
├── tailwind.config.ts       # Tailwind configuration
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## 🛠️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Update Personal Information

- Edit `src/components/Hero.tsx` for your name and intro
- Edit `src/components/About.tsx` for your bio
- Edit `src/components/Skills.tsx` to add/remove skills
- Edit `src/components/Hobbies.tsx` for your hobbies
- Edit `src/components/Contact.tsx` for your contact info

### Add Your Resume

Place your resume PDF file in the `public` folder as `resume.pdf`.

### Update GitHub Username

In `src/components/Projects.tsx`, update the GitHub API URL with your username:
```typescript
fetch('https://api.github.com/users/YOUR_USERNAME/repos?sort=updated&per_page=6')
```

## 🎨 Color Theme

The portfolio uses a dark theme with blue accents:

- **Primary**: Blue (#3B82F6)
- **Background**: Dark shades (#0a0a0f to #1e1e2e)
- **Text**: White and Gray shades
- **Accents**: Blue gradients and glow effects

## 📱 Responsive Design

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm run build
vercel deploy
```

### Other Platforms

Build the project and deploy the `.next` folder:
```bash
npm run build
npm start
```

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by Suvadip Mondal
