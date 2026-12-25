# Siddharth Divekar - Personal Portfolio Website

A high-performance, responsive portfolio website styled after the modern dark-mode aesthetic of `sreestats.in`, customized with **Siddharth Divekar**'s profile, experience, projects, and skills.

---

## 📁 Folder Structure & Downloads

Your portfolio website files are located in your local workspace directory:

```
c:\Users\hp\Documents\antigravity\brave-maxwell\
├── index.html              # Main HTML structure & content
├── css/
│   └── style.css           # Premium dark aesthetic, neon glow borders & light/dark theme CSS
├── js/
│   ├── main.js             # Theme toggle, smooth scroll, counter animations, contact form
│   └── ai-chat.js          # Interactive AI Assistant floating chat engine
├── assets/
│   └── images/             # Vector graphic portraits, skills visual & project mockups
│       ├── portrait.svg
│       ├── skills-visual.svg
│       ├── project-ecommerce.svg
│       ├── project-fitness.svg
│       └── project-photoshop.svg
└── README.md               # User guide (this file)
```

---

## 🚀 How to Run and View the Website

You have **3 simple ways** to view and run your website locally:

### Option 1: Direct File Double-Click (Zero Setup Required)
1. Open Windows File Explorer and navigate to:
   `c:\Users\hp\Documents\antigravity\brave-maxwell\`
2. Double-click the `index.html` file.
3. It will open immediately in your default web browser (Chrome, Edge, Firefox, Brave, etc.).

---

### Option 2: Run via Python Local Web Server (Recommended)
If you have Python installed on your system, you can serve it on a local HTTP port:

1. Open PowerShell or Command Prompt.
2. Navigate to the website directory:
   ```powershell
   cd c:\Users\hp\Documents\antigravity\brave-maxwell
   ```
3. Run the Python web server command:
   ```powershell
   python -m http.server 8000
   ```
4. Open your browser and go to:
   `http://localhost:8000`

---

### Option 3: Run via Node.js / VS Code Live Server
If you use Node.js or VS Code:
- Using `npx`:
  ```powershell
  npx serve c:\Users\hp\Documents\antigravity\brave-maxwell
  ```
- Using VS Code: Right-click `index.html` and select **"Open with Live Server"**.

---

## ✨ Features Included

- **Dark & Light Mode Switcher**: Click the moon/sun toggle icon on the top right to switch themes instantly.
- **Hero & About Sections**: Featuring Siddharth Divekar's Software Developer bio, key experience, and education.
- **Animated Stats Counter**: Counts up automatically when scrolling to 50,000+ Records Analyzed, 18% Forecast Improvement, and 30% Faster Report Prep.
- **Technical Skills Matrix**: Categorized breakdown of Java, Kotlin, Dart, PHP, Python, SQL, Flutter, Android Studio, and React.
- **Project Cards**: Showcasing E-Commerce Website, AI Fitness Application, and Photoshop App with tech tags.
- **Glowing Neon Contact Form**: Styled with purple/pink glowing borders, client-side validation, and instant toast notifications.
- **Floating AI Assistant**: Click the red circular `AI` button at the bottom right to chat with Siddharth's AI chatbot.
