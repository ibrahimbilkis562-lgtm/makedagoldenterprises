// ===== CURSOR =====
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
if (cursor && follower) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 80);
  });
  document.querySelectorAll('a, button, .btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px'; cursor.style.height = '20px';
      follower.style.width = '60px'; follower.style.height = '60px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px'; cursor.style.height = '10px';
      follower.style.width = '38px'; follower.style.height = '38px';
    });
  });
}

// ===== NAV SCROLL =====
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== ACTIVE NAV LINK =====
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === path || (path === '' && href === 'index.html')) link.classList.add('active');
});

// ===== HAMBURGER =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
  revealObserver.observe(el);
});

// ===== PRELOADER =====
const preloader = document.querySelector('.preloader');
if (preloader) {
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 1600);
  });
}

// ===== CHATBOT =====
const chatTrigger = document.querySelector('.chatbot-trigger');
const chatWindow = document.querySelector('.chatbot-window');
const chatClose = document.querySelector('.chat-close');
const chatInput = document.querySelector('.chat-input');
const chatSend = document.querySelector('.chat-send');
const chatMessages = document.querySelector('.chat-messages');

const API_KEY_PLACEHOLDER = 'YOUR_API_KEY'; // Injected at runtime or backend

const brandContext = `You are Makedagold Assistant, the AI concierge for Makedagold Enterprise — a premium luxury brand based in Abuja, Nigeria. 
The brand offers: Creative design & branding, Business solutions, Interior design & resin art, Beauty & cosmetics, Fashion & atelier, and Tomato paste manufacturing.
CEO is Bilkisu Saleh Ibrahim — a web developer, cybersecurity specialist, IT specialist, and cosmetologist.
Brand motto: "Crafting Value. Inspiring Excellence."
Respond elegantly, professionally, and helpfully. Keep answers concise but impactful. 
If asked about pricing or specific packages, invite them to contact the team at makedagoldent@gmail.com or visit the contact page.
Brand colors: nude, green, black, gold. Located at No. 10 Hilltop Road, Karu FHA, Abuja.`;

let chatHistory = [];

async function sendChatMessage(userMessage) {
  addMessage(userMessage, 'user');
  chatInput.value = '';
  const typing = addTyping();
  chatHistory.push({ role: 'user', content: userMessage });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: brandContext,
        messages: chatHistory
      })
    });
    const data = await response.json();
    const reply = data.content?.[0]?.text || "I apologize, I'm unable to respond at the moment. Please email us at makedagoldent@gmail.com";
    removeTyping(typing);
    addMessage(reply, 'bot');
    chatHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    removeTyping(typing);
    addMessage("Thank you for reaching out. For immediate assistance, please contact us at makedagoldent@gmail.com or call +234 703 133 6476.", 'bot');
  }
}

function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `msg ${type}`;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function addTyping() {
  const t = document.createElement('div');
  t.className = 'typing-indicator';
  t.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  chatMessages.appendChild(t);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return t;
}

function removeTyping(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }

if (chatTrigger && chatWindow) {
  chatTrigger.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open') && chatMessages.children.length === 0) {
      setTimeout(() => addMessage("Welcome to Makedagold Enterprise ✦ I'm your personal concierge. How may I assist you today?", 'bot'), 400);
    }
  });
}
if (chatClose) chatClose.addEventListener('click', () => chatWindow.classList.remove('open'));
if (chatSend) chatSend.addEventListener('click', () => { if (chatInput.value.trim()) sendChatMessage(chatInput.value.trim()); });
if (chatInput) chatInput.addEventListener('keypress', e => { if (e.key === 'Enter' && chatInput.value.trim()) sendChatMessage(chatInput.value.trim()); });

// ===== STAGGERED ANIMATION DELAYS =====
document.querySelectorAll('.stagger > *').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.1}s`;
});
