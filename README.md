# CodeAlpha_Portfolio

A premium, fully responsive personal portfolio website built with HTML5, CSS3, and Vanilla JavaScript. Features modern UI/UX design inspired by Apple, Stripe, Linear, and Vercel.

## Live Demo

[View Live Site](https://alexmorgan.dev)

## Features

- **Dark/Light Mode** - Toggle with localStorage persistence
- **Animated Typing Effect** - Dynamic role rotation in hero section
- **Custom Cursor** - Smooth following cursor with hover effects
- **Scroll Progress Bar** - Visual scroll indicator
- **Smooth Scrolling** - Section-to-section navigation
- **Project Filtering** - Filter by category with animated transitions
- **Project Search** - Real-time project search functionality
- **Project Modal** - Detailed project view with GitHub/demo links
- **Testimonial Slider** - Auto-sliding with touch support
- **Animated Counters** - Stats count up on scroll
- **Skill Progress Bars** - Animated on viewport entry
- **Contact Form** - Client-side validation with success feedback
- **Responsive Design** - Works on 320px to 1440px+
- **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation
- **Loading Screen** - Animated progress bar
- **Parallax Effects** - Floating shapes animation
- **Scroll Reveal** - Elements animate on scroll entry
- **Back to Top Button** - Appears after scrolling
- **Mobile Navigation** - Hamburger menu with overlay

## Technologies Used

- **HTML5** - Semantic markup with ARIA attributes
- **CSS3** - Custom properties, Grid, Flexbox, Animations
- **Vanilla JavaScript** - ES6+, Intersection Observer, no frameworks

## Project Structure

```
CodeAlpha_Portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles with CSS variables
├── js/
│   └── script.js       # All interactive functionality
├── images/             # Image assets (if needed)
├── assets/             # Additional assets
├── resume/
│   └── Resume.pdf      # Downloadable resume
├── README.md           # Project documentation
└── LICENSE             # MIT License
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/alexmorgan/CodeAlpha_Portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd CodeAlpha_Portfolio
   ```

3. Open `index.html` in your browser:
   ```bash
   # No build step required - pure HTML/CSS/JS
   open index.html
   ```

## Customization

### Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary: #6366F1;
    --accent: #8B5CF6;
    --success: #22C55E;
    /* ... */
}
```

### Personal Info
Update the following in `index.html`:
- Name, role, and description
- Social media links
- Project details and links
- Contact information
- Resume PDF in `resume/` folder

### Projects
Each project card uses data attributes:
```html
<article class="project-card" 
    data-category="portfolio"
    data-title="Project Name"
    data-description="Description"
    data-tech="HTML, CSS, JS"
    data-github="https://github.com"
    data-demo="https://demo.com">
```

## Deployment

### GitHub Pages
1. Push to GitHub
2. Go to Settings > Pages
3. Select "main" branch
4. Your site is live at `username.github.io/CodeAlpha_Portfolio`

### Netlify
1. Drag and drop the project folder
2. Deploy instantly

### Vercel
1. Import the GitHub repository
2. Deploy with zero configuration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## Performance

- No external frameworks or libraries
- Inline SVG icons (no HTTP requests)
- CSS-only animations where possible
- Efficient Intersection Observer for scroll effects
- Minimal DOM manipulation
- Lazy loading support

## Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Visible focus states
- Reduced motion support
- High contrast mode support
- Screen reader friendly

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Fonts: [Inter](https://fonts.google.com/specimen/Inter), [Fira Code](https://fonts.google.com/specimen/Fira+Code)
- Design inspiration: Apple, Stripe, Linear, Vercel, Framer
- Built as part of the CodeAlpha Internship Program
