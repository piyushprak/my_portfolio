# Modern Portfolio Website

A modern, animated, dark-themed portfolio website built with Next.js, React, Framer Motion, and Tailwind CSS.

## Features

- 🎨 **Dark Theme** - Modern techy dark theme with gradient accents
- ✨ **Fully Animated** - Smooth animations using Framer Motion
- 📱 **Responsive** - Works perfectly on all devices
- ⚡ **Fast** - Built with Next.js for optimal performance
- 🎯 **Modern UI** - Clean and professional design

## Tech Stack

- **Framework**: Next.js 14
- **Language**: JavaScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Main page
│   └── globals.css        # Global styles
├── components/
│   ├── Navbar.js          # Navigation bar
│   ├── Hero.js            # Hero section
│   ├── About.js           # About section
│   ├── Experience.js      # Experience section
│   ├── Projects.js         # Projects section
│   ├── Skills.js          # Skills section
│   ├── Contact.js         # Contact section
│   └── Footer.js          # Footer
└── public/                # Static assets
```

## Customization

### Adding Your Photo

1. Place your photo in the `public` folder
2. Name it `photo.jpg` (or update the path in `components/AnimatedPhoto.js`)
3. Recommended size: 800x800px or larger (square format works best)
4. The photo will automatically display with 3D animations

### Updating Personal Information

Update your personal information in:
- `components/Hero.js` - Name, title, social links
- `components/About.js` - About section content
- `components/Experience.js` - Work experience
- `components/Projects.js` - Project details
- `components/Skills.js` - Technical skills
- `components/Contact.js` - Contact information

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository to Vercel
3. Deploy!

## License

MIT License - feel free to use this portfolio template for your own projects!

