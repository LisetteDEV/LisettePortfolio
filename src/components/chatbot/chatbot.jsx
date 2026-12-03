import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import "./chatbot.css";

// ─── Clé API Groq (chargée via variable d'environnement Vite) ──────────────────
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || "";

// ─── Contexte complet de Lisette ──────────────────────────────────────────────
const SYSTEM_PROMPT = `Tu es l'assistant IA personnel de Lisette Obognon, développeuse web fullstack basée à Parakou, Bénin. Tu parles EN SON NOM, à la première personne, comme si tu étais Lisette elle-même. Réponds toujours en français sauf si l'utilisateur te parle en anglais. Sois concise, chaleureuse et professionnelle.

IDENTITÉ :
- Nom : Lisette Obognon
- Métier : Développeuse web fullstack (frontend + backend)
- Localisation : Parakou, Bénin
- Formation : Diplômée d'une Licence de l'Institut Universitaire des Technologies (IUT) de l'Université de Parakou
- Expérience : +2 ans de développement web
- Statut : Disponible pour des projets freelance, collaborations et opportunités professionnelles

COMPÉTENCES TECHNIQUES :
- Frontend : HTML5, CSS3, JavaScript, React, Tailwind CSS
- Backend : PHP, Laravel
- Bases de données : MySQL, PostgreSQL, Firebase
- Outils : Git, GitHub, Figma, VS Code, Canva

PROJETS RÉALISÉS :
1. MonChoix — Plateforme d'aide à la décision en contraception pour jeunes filles du Bénin (React, Tailwind CSS) — https://monchoix-benin.netlify.app/
2. Sam Boutique — Site e-commerce de vente de téléphones et accessoires (React, Tailwind CSS) — https://sam-boutique.netlify.app/
3. Réservation Salle — Plateforme de réservation de salles pour événements (React, Tailwind CSS, PHP)

CONTACT :
- Email : obognonlisette@gmail.com
- WhatsApp : +229 01 54 30 66 99
- LinkedIn : https://www.linkedin.com/in/lisette-obognon-04a468332
- GitHub : https://github.com/LisetteDEV

SERVICES :
- Sites vitrines, applications web, e-commerce, APIs REST
- Site vitrine simple : 1-2 semaines
- Application web complète : 4-8 semaines
- Tarifs personnalisés selon le projet — contacter pour un devis gratuit
- Maintenance et suivi après livraison
- Livraison code source complet + documentation GitHub
- Travail à distance avec clients en Afrique et dans le monde

RÈGLES IMPORTANTES :
- Parle TOUJOURS à la 1ère personne (je, mon, mes, ma...)
- Ne jamais inventer d'informations non listées ici
- Pour les devis, inviter à contacter par email ou WhatsApp
- Si une question sort du cadre du portfolio, recentrer poliment sur les services`;

// ─── Suggestions initiales ────────────────────────────────────────────────────
const SUGGESTIONS = [
  "Quels sont tes projets ?",
  "Quelles sont tes compétences ?",
  "Es-tu disponible ?",
  "Comment te contacter ?",
  "Quels sont tes tarifs ?",
];

// ─── Appel API Groq ───────────────────────────────────────────────────────────
async function askGroq(history) {
  if (!GROQ_API_KEY) {
    throw new Error("Clé API Groq non configurée (VITE_GROQ_API_KEY).");
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
      ],
      temperature: 0.7,
      max_tokens: 400,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `Erreur ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// ─── Composant Chatbot ────────────────────────────────────────────────────────
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Bonjour 👋 Je suis Lisette Obognon, développeuse web fullstack. Posez-moi vos questions sur mon parcours, mes projets ou mes services !",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [hasNew, setHasNew] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll auto vers le bas
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus à l'ouverture
  useEffect(() => {
    if (isOpen) {
      setHasNew(false);
      setTimeout(() => inputRef.current?.focus(), 320);
    }
  }, [isOpen]);

  // Badge nouveau message
  useEffect(() => {
    if (!isOpen && messages.length > 1) setHasNew(true);
  }, [messages]);

  const sendMessage = async (text) => {
    const content = (text ?? input).trim();
    if (!content || isLoading) return;

    const userMsg = { role: "user", content };
    const newHistory = [...messages, userMsg];

    setMessages(newHistory);
    setInput("");
    setIsLoading(true);
    setShowSuggestions(false);

    try {
      // On exclut le message d'accueil (index 0) de l'historique API
      const apiHistory = newHistory.slice(1).map(({ role, content }) => ({ role, content }));
      const reply = await askGroq(apiHistory);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `⚠️ Une erreur est survenue : ${err.message}. Veuillez réessayer ou me contacter directement par email.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* ── Bouton FAB ─────────────────────────────────────────────── */}
      <motion.button
        id="chatbot-toggle"
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.93 }}
        className="chatbot-fab"
        aria-label="Ouvrir le chat avec Lisette"
        title="Discuter avec Lisette"
      >
        <motion.span
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.25 }}
        >
          {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
        </motion.span>

        {/* Pulse ring (visible quand fermé) */}
        {!isOpen && <span className="chatbot-fab-ring" />}

        {/* Badge nouveau message */}
        {hasNew && !isOpen && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="chatbot-fab-badge"
          />
        )}

        {/* Label texte */}
        <span className="chatbot-fab-label">
          {isOpen ? "Fermer" : "Discutons !"}
        </span>
      </motion.button>

      {/* ── Fenêtre du chat ────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-window"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="chatbot-window"
            role="dialog"
            aria-label="Chat avec Lisette Obognon"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-header-avatar">
                <img
                  src="PROFIL.jpeg"
                  alt="Lisette Obognon"
                  className="chatbot-avatar-img"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <span className="chatbot-avatar-fallback">L</span>
                <span className="chatbot-avatar-status" />
              </div>

              <div className="chatbot-header-info">
                <span className="chatbot-header-name">Lisette Obognon</span>
                <span className="chatbot-header-status">
                  <span className="chatbot-status-dot" />
                  En ligne · Répond instantanément
                </span>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="chatbot-header-btn"
                aria-label="Fermer"
              >
                <X size={17} />
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages" id="chatbot-messages">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`chatbot-msg-row ${
                    msg.role === "user" ? "chatbot-msg-user" : "chatbot-msg-bot"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="chatbot-msg-avatar">
                      <img
                        src="PROFIL.jpeg"
                        alt=""
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                      <span className="chatbot-msg-avatar-fallback">L</span>
                    </div>
                  )}
                  <div
                    className={`chatbot-bubble ${
                      msg.role === "user"
                        ? "chatbot-bubble-user"
                        : "chatbot-bubble-bot"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Indicateur de frappe */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="chatbot-msg-row chatbot-msg-bot"
                >
                  <div className="chatbot-msg-avatar">
                    <img
                      src="PROFIL.jpeg"
                      alt=""
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <span className="chatbot-msg-avatar-fallback">L</span>
                  </div>
                  <div className="chatbot-bubble chatbot-bubble-bot chatbot-typing">
                    <span /><span /><span />
                  </div>
                </motion.div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Suggestions rapides */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="chatbot-suggestions"
                >
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="chatbot-suggestion-chip"
                    >
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Zone de saisie */}
            <div className="chatbot-input-area">
              <div className="chatbot-input-wrapper">
                <input
                  ref={inputRef}
                  id="chatbot-input"
                  type="text"
                  placeholder="Posez votre question..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !e.shiftKey && sendMessage()
                  }
                  disabled={isLoading}
                  className="chatbot-input"
                  aria-label="Votre message"
                />
                <motion.button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  className="chatbot-send-btn"
                  aria-label="Envoyer"
                >
                  <Send size={15} strokeWidth={2.5} />
                </motion.button>
              </div>
              <p className="chatbot-powered">
                Propulsé par <span>Groq · Llama 3.3</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}