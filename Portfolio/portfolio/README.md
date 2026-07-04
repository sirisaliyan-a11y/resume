# Siri B C — Personal Portfolio Website

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS compatibility, and professional presentation.

![Portfolio Preview](assets/images/profile-placeholder.svg)

## Project Overview

This portfolio showcases **Siri B C** — a BSc Computer Science student with expertise in Software Development, Python Programming, Data Analytics, and Renewable Energy. The site features a clean glassmorphism design, smooth animations, dark/light mode, and interactive sections optimized for performance and SEO.

## Features

- **Modern Glassmorphism UI** — Frosted glass cards with soft gradients and subtle shadows
- **Dark & Light Mode** — Theme toggle with localStorage persistence
- **Responsive Design** — Fully optimized for mobile, tablet, and desktop
- **Typing Animation** — Dynamic job title rotation in the hero section
- **Particle.js Background** — Interactive particle network in the hero
- **AOS Animations** — Smooth scroll-triggered reveal animations
- **Animated Skill Bars** — Progress bars that animate on scroll
- **Experience & Education Timelines** — Clean, responsive timeline layouts
- **Contact Form** — EmailJS integration for backend-free email delivery
- **Sticky Navigation** — Active section highlighting with animated underline
- **Scroll Progress Bar** — Visual page scroll indicator
- **Back to Top Button** — Smooth scroll to top
- **Loading Screen** — Elegant page load transition
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- **ATS Friendly** — Print-friendly styles and semantic HTML
- **High Performance** — Lazy loading, minimal dependencies, optimized assets

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 (Semantic) |
| Styling | CSS3, Custom Properties, Glassmorphism |
| Scripting | Vanilla JavaScript (ES6+) |
| Framework | Bootstrap 5.3 |
| Animations | AOS (Animate On Scroll) |
| Particles | particles.js |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Poppins, Inter) |
| Email | EmailJS |
| Deployment | GitHub Pages, Netlify, Vercel |

## Color Palette

| Role | Color |
|------|-------|
| Primary | `#4F46E5` |
| Secondary | `#06B6D4` |
| Accent | `#8B5CF6` |
| Light Background | `#FFFFFF` |
| Dark Background | `#0F172A` |

## Folder Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # All styles (themes, responsive, animations)
├── js/
│   └── script.js           # All JavaScript (modular, commented)
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── Siri_BC_Resume.pdf   # Replace with your resume
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Local Setup

1. **Clone or download** the repository:

   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Replace placeholder assets:**
   - Add your profile photo to `assets/images/` (update path in `index.html`)
   - Add your resume PDF as `assets/resume/Siri_BC_Resume.pdf`

3. **Configure EmailJS** (for contact form):
   - Create a free account at [EmailJS](https://www.emailjs.com/)
   - Create an email service and template
   - Update credentials in `js/script.js`:

     ```javascript
     emailjs: {
       publicKey: 'YOUR_PUBLIC_KEY',
       serviceId: 'YOUR_SERVICE_ID',
       templateId: 'YOUR_TEMPLATE_ID'
     }
     ```

4. **Run locally:**

   **Option A — VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

   **Option B — Python HTTP Server:**
   ```bash
   # Python 3
   python -m http.server 8080
   ```
   Open `http://localhost:8080` in your browser.

   **Option C — Node.js (npx):**
   ```bash
   npx serve .
   ```

## Customization

| What to Change | Where |
|----------------|-------|
| Personal info | `index.html` — each section |
| Colors & theme | `css/style.css` — `:root` variables |
| Typing strings | `js/script.js` — `CONFIG.typing.strings` |
| EmailJS keys | `js/script.js` — `CONFIG.emailjs` |
| Statistics counts | `index.html` — `data-count` attributes |
| Skill percentages | `index.html` — `data-width` attributes |

## Deployment

### GitHub Pages

1. Push the `portfolio` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)` or `/portfolio` folder
4. Save — your site will be live at `https://yourusername.github.io/portfolio/`

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Click **Add new site → Import an existing project**
3. Connect your GitHub repository
4. Set **Publish directory** to `portfolio` (or root if repo is the portfolio folder)
5. Click **Deploy site**

Alternatively, drag and drop the `portfolio` folder onto [Netlify Drop](https://app.netlify.com/drop).

### Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Set **Root Directory** to `portfolio` if needed
5. Click **Deploy**

For CLI deployment:
```bash
npm i -g vercel
cd portfolio
vercel
```

## Performance Tips

- Replace SVG profile placeholder with an optimized WebP/JPG image
- Compress resume PDF before uploading
- Use CDN links (already configured) for libraries
- Enable caching headers on your hosting platform

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is open source and available for personal and educational use.

## Author

**Siri B C**
- Email: sirisaliyan@gmail.com
- LinkedIn: [siri-b-c](https://www.linkedin.com/in/siri-b-c-279184287)
- GitHub: [sirisaliyan-a11y](https://github.com/sirisaliyan-a11y)
- Location: Bengaluru, Karnataka, India

---

Made with ❤️ using HTML, CSS & JavaScript
