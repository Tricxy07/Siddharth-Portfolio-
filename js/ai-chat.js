/**
 * SIDDHARTH DIVEKAR - INTERACTIVE AI ASSISTANT CHATBOT
 */

document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('open-ai-btn');
  const closeBtn = document.getElementById('close-ai-btn');
  const modalOverlay = document.getElementById('ai-modal-overlay');
  const sendBtn = document.getElementById('ai-send-btn');
  const input = document.getElementById('ai-chat-input');
  const chatBody = document.getElementById('ai-chat-body');

  if (!openBtn || !modalOverlay) return;

  // Open Modal
  openBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
  });

  // Close Modal
  closeBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  // Send Message logic
  function handleSendMessage() {
    const text = input.value.trim();
    if (!text) return;

    // Append User Bubble
    appendBubble(text, 'user');
    input.value = '';

    // Generate AI Reply after short delay
    setTimeout(() => {
      const reply = generateAiReply(text);
      appendBubble(reply, 'bot');
    }, 600);
  }

  sendBtn.addEventListener('click', handleSendMessage);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  });

  function appendBubble(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function generateAiReply(query) {
    const q = query.toLowerCase();

    if (q.includes('skill') || q.includes('technology') || q.includes('language')) {
      return "Siddharth focuses on Machine Learning & Data Science: regression, classification, clustering, model evaluation, statistics and data preprocessing, using Python, NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn and TensorFlow. He also knows SQL, Java, Dart, C/C++, PHP and JavaScript.";
    } else if (q.includes('project') || q.includes('build') || q.includes('work')) {
      return "Siddharth has built several notable projects including an E-Commerce Website (PHP & MySQL), an AI Fitness & Meal Recommender App (Flutter & Dart), and an Android Photoshop Image Editor with custom color grading (Java).";
    } else if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('study')) {
      return "Siddharth is currently pursuing his B.E. in Computer Engineering at Terna Engineering College, Navi Mumbai (Expected 2027), after completing a Diploma in Computer Engineering at S.H. Jondhale Polytechnic (2021-2024).";
    } else if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire')) {
      return "You can reach Siddharth via email at siddharthdivekar03@gmail.com or call him at +91-9326170012. He is based in Thane, Maharashtra, India.";
    } else if (q.includes('leadership') || q.includes('experience')) {
      return "Siddharth served as Internal Management Lead for Avalon 2025 at Terna Engineering College and Sponsorship Lead for the Association of Computer Engineering at S.H. Jondhale Polytechnic!";
    } else if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
      return "Hello! I am Siddharth's AI Assistant. Ask me anything about Siddharth's projects, technical skills, background, or contact details!";
    } else {
      return "Thanks for asking! Siddharth is a passionate Software Developer now focused on Machine Learning & Data Science. Feel free to download his resume or drop a message via the contact form!";
    }
  }
});
