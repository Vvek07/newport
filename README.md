# Vivek Patil - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and TailwindCSS featuring elegant animations, dark mode support, and premium design.

## 🚀 Features

- **Modern Design**: Premium, clean, and professional appearance
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Dark Mode**: Seamless light/dark theme switching
- **Smooth Animations**: Framer Motion powered animations and transitions
- **SEO Optimized**: Complete meta tags, structured data, and sitemap
- **Performance Focused**: Fast loading with Vite bundling
- **Accessible**: WCAG compliant with proper ARIA labels
- **Contact Form**: EmailJS integration for message handling

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: EmailJS
- **Deployment**: Vercel (configured)

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd vivek-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🎨 Customization Guide

### 1. Personal Information

Update your personal details in the following components:

**Contact Information** (`src/components/Contact.jsx`):
```javascript
// Update email and contact details
const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email',
    value: 'your.email@gmail.com', // Update this
    link: 'mailto:your.email@gmail.com'
  },
  // ... update other contact info
];
```

**Social Links** (in `Contact.jsx` and `Footer.jsx`):
```javascript
const socialLinks = [
  {
    icon: <Linkedin className="w-6 h-6" />,
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourprofile', // Update this
  },
  // ... update other social links
];
```

### 2. SEO and Meta Tags

Update SEO information in `index.html`:
```html
<title>Your Name - Software Developer | Your Tagline</title>
<meta name="description" content="Your professional description..." />
<link rel="canonical" href="https://yourdomain.com" />
```

### 3. Projects Section

Update your projects in `src/components/Projects.jsx`:
```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Project description...',
    technologies: ['React', 'Node.js', '...'],
    github: 'https://github.com/yourusername/project',
    demo: 'https://yourproject.com',
    // ... other project details
  },
  // ... add more projects
];
```

### 4. Skills Section

Update your skills in `src/components/Skills.jsx`:
```javascript
const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', level: 90, color: 'from-yellow-400 to-orange-500' },
      // ... update your skills and proficiency levels
    ]
  },
  // ... update skill categories
];
```

### 5. EmailJS Setup (Contact Form)

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Set up your email service and template
3. Update the configuration in `src/components/Contact.jsx`:
```javascript
// Replace with your EmailJS configuration
const serviceID = 'YOUR_SERVICE_ID';
const templateID = 'YOUR_TEMPLATE_ID';
const publicKey = 'YOUR_PUBLIC_KEY';

// Uncomment the actual email sending line
await emailjs.sendForm(serviceID, templateID, formRef.current, publicKey);
```

### 6. Resume/CV

1. Add your resume PDF to the `public` folder
2. Update the resume download links in Hero and Contact components

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Manual Build

```bash
npm run build
```

## 📝 Content Update Checklist

- [ ] Update personal information and contact details
- [ ] Replace placeholder images with your photos
- [ ] Update project descriptions and links
- [ ] Modify skills and proficiency levels
- [ ] Update education and experience details
- [ ] Add your resume/CV file
- [ ] Configure EmailJS for contact form
- [ ] Update social media links
- [ ] Update SEO meta tags and domain references
- [ ] Test all links and functionality
- [ ] Verify responsive design on different devices

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using React, TailwindCSS, and modern web technologies.**
