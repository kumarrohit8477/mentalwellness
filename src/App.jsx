import React, { useState, useEffect, useRef } from 'react';
import { X, MessageCircle, Send, Menu } from 'lucide-react';

// --- CSS Styles (Serene Nature Palette) ---
const cssStyles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

:root {
    --primary-color: #0d9488;
    --primary-hover: #0f766e;
    --secondary-gradient: linear-gradient(135deg, #2dd4bf 0%, #0ea5e9 100%);
    --text-dark: #1e293b;
    --text-gray: #64748b;
    --bg-light: #f0f9ff;
    --bg-off-white: #f8fafc;
    --white: #ffffff;
    --success: #10b981;
    --purple: #8b5cf6;
    --red-bg: #fef2f2;
    --red-text: #991b1b;
    --shadow-sm: 0 1px 3px rgba(148, 163, 184, 0.1);
    --shadow-md: 0 4px 6px -1px rgba(148, 163, 184, 0.1), 0 2px 4px -1px rgba(148, 163, 184, 0.06);
    --shadow-lg: 0 10px 15px -3px rgba(148, 163, 184, 0.1), 0 4px 6px -2px rgba(148, 163, 184, 0.05);
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-off-white);
    color: var(--text-dark);
    line-height: 1.6;
}

.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.text-center { text-align: center; }

/* Buttons */
.btn {
    padding: 14px 28px;
    border-radius: 50px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.3s ease;
    letter-spacing: 0.025em;
    display: inline-block;
}
.btn-white { background-color: var(--white); color: var(--primary-color); box-shadow: var(--shadow-md); }
.btn-white:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.btn-indigo { background-color: var(--primary-color); color: var(--white); }
.btn-indigo:hover { background-color: var(--primary-hover); box-shadow: var(--shadow-md); }
.btn-green { background-color: var(--success); color: var(--white); }
.btn-green:hover { background-color: #059669; }
.btn-purple { background-color: var(--purple); color: var(--white); }
.btn-purple:hover { background-color: #7c3aed; }
.btn-gray { background-color: #cbd5e1; color: #334155; }

/* Navigation */
.navbar {
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: var(--shadow-sm);
    position: sticky;
    top: 0;
    z-index: 50;
    height: 70px;
    display: flex;
    align-items: center;
}
.nav-container { display: flex; justify-content: space-between; align-items: center; width: 100%; }
.logo { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); letter-spacing: -0.025em; cursor: pointer; }
.nav-links { display: flex; gap: 24px; }
.nav-links a { text-decoration: none; color: var(--text-gray); font-weight: 500; transition: color 0.2s; font-size: 0.95rem; cursor: pointer; }
.nav-links a:hover { color: var(--primary-color); }

/* Hero */
.hero-section {
    background: var(--secondary-gradient);
    color: white;
    padding: 100px 0;
    position: relative;
    overflow: hidden;
}
.hero-section::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: radial-gradient(circle at top right, rgba(255,255,255,0.1) 0%, transparent 60%);
    pointer-events: none;
}
.breathing-icon-wrapper { animation: breathe 4s ease-in-out infinite; display: inline-block; margin-bottom: 2rem; }
.breathing-icon {
    width: 100px; height: 100px; background-color: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(5px); border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-size: 3rem; border: 1px solid rgba(255, 255, 255, 0.3);
}
.hero-title { font-size: 3.5rem; margin-bottom: 1.5rem; font-weight: 800; letter-spacing: -0.03em; text-shadow: 0 2px 10px rgba(0,0,0,0.05); }
.hero-desc { font-size: 1.35rem; margin-bottom: 2.5rem; opacity: 0.95; max-width: 700px; margin-left: auto; margin-right: auto; font-weight: 300; }

@keyframes breathe {
    0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
    50% { transform: scale(1.08); box-shadow: 0 0 20px 10px rgba(255, 255, 255, 0.2); }
}
.fade-in { animation: fadeIn 1s ease-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

/* Sections */
.section { padding: 80px 0; }
.section.bg-light { background-color: var(--bg-light); }
.section-header h2 { font-size: 2.5rem; color: var(--text-dark); margin-bottom: 16px; letter-spacing: -0.02em; }
.section-header p { font-size: 1.25rem; color: var(--text-gray); max-width: 600px; margin: 0 auto; }

/* Mood */
.mood-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 20px; max-width: 800px; margin: 32px auto; }
.mood-btn {
    background: white; border: 2px solid #e2e8f0; border-radius: 16px; padding: 24px 16px;
    cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: var(--shadow-sm);
}
.mood-btn:hover { transform: translateY(-8px); border-color: var(--primary-color); box-shadow: var(--shadow-lg); }
.mood-btn.selected { border-color: var(--primary-color); background-color: #f0fdfa; transform: translateY(-5px); box-shadow: var(--shadow-md); }
.emoji { font-size: 2.5rem; margin-bottom: 12px; display: block; }
.mood-response { margin-top: 32px; padding: 32px; background-color: var(--white); border-left: 4px solid var(--primary-color); border-radius: 8px; box-shadow: var(--shadow-md); }

/* Cards */
.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 40px; margin-top: 40px; }
.card {
    background: var(--white); padding: 40px; border-radius: 24px; box-shadow: var(--shadow-md);
    transition: all 0.4s ease; border: 1px solid #f1f5f9; display: flex; flex-direction: column; align-items: flex-start;
}
.card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lg); border-color: #ccfbf1; }
.card-icon {
    font-size: 3rem; margin-bottom: 24px; background: var(--bg-light); width: 80px; height: 80px;
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
}
.card h3 { font-size: 1.5rem; margin-bottom: 12px; color: var(--text-dark); }
.card p { color: var(--text-gray); margin-bottom: 24px; line-height: 1.7; flex-grow: 1; }

/* Support */
.crisis-box {
    background-color: var(--red-bg); border: 1px solid #fee2e2; border-radius: 16px; padding: 32px;
    margin-bottom: 48px; max-width: 800px; margin-left: auto; margin-right: auto;
}
.crisis-box h3 { color: #b91c1c; margin-bottom: 16px; font-size: 1.5rem; }
.crisis-contacts { color: #991b1b; font-weight: 600; line-height: 2; font-size: 1.1rem; }
.support-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; max-width: 850px; margin: 0 auto; }
.support-card { padding: 32px; border-radius: 16px; text-align: left; border: 1px solid transparent; }
.support-card.blue { background-color: #eff6ff; border-color: #dbeafe; }
.support-card.green { background-color: #ecfdf5; border-color: #d1fae5; }
.support-card h4 { margin-bottom: 12px; font-size: 1.25rem; }
.support-card.blue h4 { color: #1e40af; } .support-card.green h4 { color: #065f46; }

/* Footer */
footer { background-color: #0f172a; color: var(--white); padding: 64px 0; margin-top: 40px; }
footer .logo { color: var(--white); }
footer p { color: #94a3b8; margin-bottom: 24px; font-size: 1.1rem; }

/* Modal */
.modal-overlay {
    position: fixed; inset: 0; background-color: rgba(15, 23, 42, 0.6); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; z-index: 100;
}
.modal-content {
    background: var(--white); padding: 40px; border-radius: 24px; max-width: 480px; width: 90%;
    position: relative; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); max-height: 90vh; overflow-y: auto;
}
.modal-content.wide { max-width: 700px; }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; border-bottom: 1px solid #f1f5f9; padding-bottom: 16px; }
.close-btn { background: none; border: none; cursor: pointer; color: var(--text-gray); transition: color 0.2s; }
.close-btn:hover { color: var(--red-text); }

/* Chatbot */
.chat-toggle-btn {
    position: fixed; bottom: 32px; right: 32px; background: linear-gradient(135deg, var(--primary-color), #0ea5e9);
    color: var(--white); width: 60px; height: 60px; border-radius: 50%; border: none;
    cursor: pointer; box-shadow: 0 10px 25px -5px rgba(13, 148, 136, 0.4); z-index: 99;
    display: flex; align-items: center; justify-content: center; transition: transform 0.3s;
}
.chat-toggle-btn:hover { transform: scale(1.1) rotate(10deg); }
.chatbot-container {
    position: fixed; bottom: 100px; right: 32px; width: 350px; background: var(--white);
    border-radius: 20px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); border: 1px solid #e2e8f0;
    display: flex; flex-direction: column; z-index: 100; overflow: hidden;
}
.chatbot-header { background: var(--secondary-gradient); color: var(--white); padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; }
.chatbot-messages { padding: 20px; height: 350px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; background-color: #f8fafc; }
.message-bubble { padding: 10px 16px; border-radius: 12px; display: inline-block; max-width: 85%; font-size: 0.95rem; line-height: 1.5; }
.msg-user { background-color: var(--primary-color); color: white; align-self: flex-end; text-align: right; border-bottom-right-radius: 2px; }
.msg-bot { background-color: white; border: 1px solid #e2e8f0; color: var(--text-dark); align-self: flex-start; text-align: left; border-bottom-left-radius: 2px; }
.chatbot-input-area { padding: 16px; border-top: 1px solid #e2e8f0; display: flex; gap: 10px; background: white; }
.chatbot-input { flex: 1; padding: 10px 14px; border: 1px solid #cbd5e1; border-radius: 50px; outline: none; }
.chatbot-input:focus { border-color: var(--primary-color); }

/* Mobile */
@media (max-width: 768px) {
    .nav-links { display: none; }
    .hero-title { font-size: 2.5rem; }
    .hero-section { padding: 60px 0; }
    .chatbot-container { right: 0; left: 0; bottom: 0; width: 100%; border-radius: 20px 20px 0 0; }
}
`;

// --- Data Constants ---
const MOODS = [
  { id: 'great', emoji: '😊', label: 'Great', response: "That's wonderful! Keep nurturing those positive feelings. Consider sharing your joy with others or practicing gratitude." },
  { id: 'good', emoji: '🙂', label: 'Good', response: "It's great that you're feeling good! This is a perfect time to engage in activities that bring you fulfillment." },
  { id: 'okay', emoji: '😐', label: 'Okay', response: "It's perfectly normal to feel okay. Consider doing something small that usually brings you comfort or joy." },
  { id: 'low', emoji: '😔', label: 'Low', response: "Thank you for being honest about how you're feeling. Remember that difficult feelings are temporary. Consider reaching out to someone you trust." },
  { id: 'struggling', emoji: '😢', label: 'Struggling', response: "I'm sorry you're going through a tough time. Your feelings are valid. Please consider speaking with a mental health professional if you need support." }
];

const RESOURCES = [
  {
    id: 'meditation',
    icon: '🧘‍♂️',
    title: 'Meditation',
    desc: 'Guided meditation sessions to help you find inner peace and reduce stress.',
    btnColor: 'btn-indigo',
    btnText: 'Start Meditating',
    modalContent: {
      title: 'Meditation Guide',
      body: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ fontWeight: 600, fontSize: '1.125rem' }}>Simple Meditation Guide:</h4>
          <ol style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
            <li>Find a quiet, comfortable place to sit</li>
            <li>Close your eyes or soften your gaze</li>
            <li>Focus on your natural breathing</li>
            <li>When your mind wanders, gently return to your breath</li>
            <li>Start with 5-10 minutes daily</li>
          </ol>
          <div style={{ backgroundColor: '#eff6ff', padding: '16px', borderRadius: '8px' }}>
            <p style={{ color: '#1e40af' }}><strong>Tip:</strong> There's no "perfect" way to meditate. Be patient with yourself.</p>
          </div>
        </div>
      )
    }
  },
  {
    id: 'journaling',
    icon: '📝',
    title: 'Journaling',
    desc: 'Express your thoughts and feelings through guided journaling prompts.',
    btnColor: 'btn-green',
    btnText: 'Start Writing',
    modalContent: {
      title: 'Journaling Prompts',
      body: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ fontWeight: 600, fontSize: '1.125rem' }}>Daily Journaling Prompts:</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['💭 What am I grateful for today?', '🌟 What went well today?', '💪 What challenge did I overcome?', '❤️ How did I show kindness?'].map((item, i) => (
              <li key={i} style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '8px' }}>{item}</li>
            ))}
          </ul>
        </div>
      )
    }
  },
  {
    id: 'coping',
    icon: '💪',
    title: 'Coping Skills',
    desc: 'Learn practical techniques to manage anxiety, stress, and difficult emotions.',
    btnColor: 'btn-purple',
    btnText: 'Learn Skills',
    modalContent: {
      title: 'Healthy Coping Strategies',
      body: (
        <div style={{ display: 'grid', gap: '16px' }}>
          <div style={{ backgroundColor: '#f3e8ff', padding: '16px', borderRadius: '8px' }}>
            <h5 style={{ fontWeight: 600, color: '#6b21a8' }}>🌬️ Breathing Techniques</h5>
            <p style={{ color: '#7e22ce' }}>Try the 4-7-8 technique: Inhale for 4, hold for 7, exhale for 8</p>
          </div>
          <div style={{ backgroundColor: '#f3e8ff', padding: '16px', borderRadius: '8px' }}>
            <h5 style={{ fontWeight: 600, color: '#6b21a8' }}>🏃‍♀️ Physical Activity</h5>
            <p style={{ color: '#7e22ce' }}>Even a 10-minute walk can help reduce stress.</p>
          </div>
        </div>
      )
    }
  }
];

// --- Sub-Components ---

const Navbar = () => (
  <nav className="navbar">
    <div className="container nav-container">
      <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        🧘‍♀️ MindfulSpace
      </div>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#resources">Resources</a>
        <a href="#support">Support</a>
      </div>
      <div className="md:hidden text-gray-500">
        {/* Mobile menu placeholder - logic omitted for brevity in this artifact */}
        <Menu size={24} />
      </div>
    </div>
  </nav>
);

const HeroSection = ({ onStartBreathing }) => (
  <section id="home" className="hero-section">
    <div className="container text-center">
      <div className="breathing-icon-wrapper">
        <div className="breathing-icon">
          <span>🌸</span>
        </div>
      </div>
      <h1 className="hero-title fade-in">Your Mental Wellness Journey</h1>
      <p className="hero-desc fade-in">Take a moment to breathe, reflect, and nurture your mind. You deserve peace and happiness.</p>
      <button onClick={onStartBreathing} className="btn btn-white">Start Breathing Exercise</button>
    </div>
  </section>
);

const MoodSection = () => {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <section className="section">
      <div className="container text-center">
        <div className="section-header">
          <h2>How are you feeling today?</h2>
        </div>
        <div className="mood-grid">
          {MOODS.map((mood) => (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood)}
              className={`mood-btn ${selectedMood?.id === mood.id ? 'selected' : ''}`}
            >
              <div className="emoji">{mood.emoji}</div>
              <div>{mood.label}</div>
            </button>
          ))}
        </div>
        {selectedMood && (
          <div className="mood-response fade-in">
            <p>{selectedMood.response}</p>
          </div>
        )}
      </div>
    </section>
  );
};

const ResourceCard = ({ icon, title, desc, btnColor, btnText, onClick }) => (
  <div className="card">
    <div className="card-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
    <button onClick={onClick} className={`btn ${btnColor}`}>{btnText}</button>
  </div>
);

const ResourcesSection = ({ onOpenModal }) => (
  <section id="resources" className="section bg-light">
    <div className="container">
      <div className="section-header">
        <h2>Wellness Resources</h2>
        <p>Tools and techniques to support your mental health journey</p>
      </div>
      <div className="card-grid">
        {RESOURCES.map((res) => (
          <ResourceCard
            key={res.id}
            {...res}
            onClick={() => onOpenModal(res.modalContent)}
          />
        ))}
      </div>
    </div>
  </section>
);

const SupportSection = () => (
  <section id="support" className="section">
    <div className="container text-center">
      <div className="section-header">
        <h2>Remember: You're Not Alone</h2>
      </div>
      <div className="crisis-box">
        <h3>Crisis Support</h3>
        <p>If you're having thoughts of self-harm or suicide, please reach out immediately:</p>
        <div className="crisis-contacts">
          <div>🇺🇸 National Suicide Prevention Lifeline: 988</div>
          <div>🇺🇸 Crisis Text Line: Text HOME to 741741</div>
          <div>🌍 International: befrienders.org</div>
        </div>
      </div>
      <div className="support-grid">
        <div className="support-card blue">
          <h4>Professional Help</h4>
          <p>Consider speaking with a therapist, counselor, or your healthcare provider about your mental health.</p>
        </div>
        <div className="support-card green">
          <h4>Support Groups</h4>
          <p>Connect with others who understand your experiences through local or online support groups.</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="container text-center">
      <div className="logo" style={{ marginBottom: '16px', display: 'inline-block' }}>🧘‍♀️ MindfulSpace</div>
      <p>Your mental health matters. Take it one day at a time.</p>
      <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
        This website provides general wellness information and is not a substitute for professional medical advice.
      </p>
    </div>
  </footer>
);

const BreathingModal = ({ isOpen, onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [instruction, setInstruction] = useState('Click start to begin');
  const [phase, setPhase] = useState(0); // 0: inhale, 1: hold, 2: exhale, 3: hold
  const activeRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      setIsActive(false);
      setInstruction('Click start to begin');
      activeRef.current = false;
    }
  }, [isOpen]);

  useEffect(() => {
    let timeout;
    const phases = [
      { text: 'Breathe in...', time: 4000 },
      { text: 'Hold...', time: 2000 },
      { text: 'Breathe out...', time: 4000 },
      { text: 'Hold...', time: 2000 }
    ];

    const runCycle = (currentPhase) => {
      if (!activeRef.current) return;

      setInstruction(phases[currentPhase].text);
      setPhase(currentPhase);

      timeout = setTimeout(() => {
        if (activeRef.current) {
          runCycle((currentPhase + 1) % 4);
        }
      }, phases[currentPhase].time);
    };

    if (isActive) {
      activeRef.current = true;
      runCycle(0);
    } else {
      activeRef.current = false;
      clearTimeout(timeout);
    }

    return () => clearTimeout(timeout);
  }, [isActive]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content text-center">
        <div className="modal-header" style={{ justifyContent: 'center', border: 'none' }}>
          <h3>Breathing Exercise</h3>
        </div>
        <div
          className="breathing-circle-wrapper"
          style={{ transition: 'transform 4s ease-in-out', transform: isActive && (phase === 0 || phase === 1) ? 'scale(1.2)' : 'scale(1)' }}
        >
          <div
            className="breathing-orb"
            style={{
              transform: isActive && (phase === 0 || phase === 1) ? 'scale(1.2)' : 'scale(1)',
              transition: 'transform 4s ease-in-out'
            }}
          ></div>
        </div>
        <div className="instruction-text" style={{ fontSize: '1.25rem', marginBottom: '24px', minHeight: '2rem' }}>
          {instruction}
        </div>
        <div className="modal-actions">
          {!isActive && (
            <button onClick={() => setIsActive(true)} className="btn btn-indigo">Start</button>
          )}
          <button onClick={onClose} className="btn btn-gray">Close</button>
        </div>
      </div>
    </div>
  );
};

const InfoModal = ({ isOpen, onClose, content }) => {
  if (!isOpen || !content) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content wide">
        <div className="modal-header">
          <h3>{content.title}</h3>
          <button onClick={onClose} className="close-btn"><X size={24} /></button>
        </div>
        <div className="modal-body">
          {content.body}
        </div>
      </div>
    </div>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botReplies = [
        "I'm here for you. Tell me more about what you're feeling.",
        "That sounds difficult. I'm listening.",
        "You're stronger than you think. How can I support you right now?",
        "Let's take a deep breath together. What’s on your mind?",
        "It is okay to feel this way. Naming your emotions can be a good first step."
      ];
      const reply = botReplies[Math.floor(Math.random() * botReplies.length)];
      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      <button
        className={`chat-toggle-btn ${isOpen ? 'hidden' : 'flex'}`}
        onClick={() => setIsOpen(true)}
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        <MessageCircle size={28} />
      </button>

      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h3>Mindful AI Chatbot</h3>
            <button onClick={() => setIsOpen(false)} className="close-chat"><X size={20} /></button>
          </div>
          <div className="chatbot-messages">
            {messages.length === 0 && (
              <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>Say hello! 👋</p>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`message-bubble ${msg.sender === 'user' ? 'msg-user' : 'msg-bot'}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="message-bubble msg-bot">Typing...</div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="chatbot-input-area">
            <input
              type="text"
              className="chatbot-input"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="btn-send" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--primary-color)' }}>
              <Send size={24} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// --- Main App Component ---

const App = () => {
  const [activeModal, setActiveModal] = useState(null); // 'breathing', 'info'
  const [infoContent, setInfoContent] = useState(null);

  const openInfoModal = (content) => {
    setInfoContent(content);
    setActiveModal('info');
  };

  return (
    <div className="app-root">
      {/* Injecting Styles */}
      <style>{cssStyles}</style>

      <Navbar />

      <HeroSection onStartBreathing={() => setActiveModal('breathing')} />

      <MoodSection />

      <ResourcesSection onOpenModal={openInfoModal} />

      <SupportSection />

      <Footer />

      {/* Modals */}
      <BreathingModal
        isOpen={activeModal === 'breathing'}
        onClose={() => setActiveModal(null)}
      />

      <InfoModal
        isOpen={activeModal === 'info'}
        content={infoContent}
        onClose={() => setActiveModal(null)}
      />

      <Chatbot />
    </div>
  );
};

export default App;