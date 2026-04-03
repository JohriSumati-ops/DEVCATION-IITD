/* ============================================================
   AI CHAT FUNCTIONALITY
   ============================================================ */

let chatHistory = [];
const AI_RESPONSES = {
  stream: "To choose your stream, consider:\n- Your strengths in subjects\n- Your career interests\n- Market demand\n\nPCM: Engineering, Tech\nPCB: Medicine, Healthcare\nCommerce: Finance, Business\nHumanities: Civil Services, Media",
  jee: "JEE Preparation Tips:\n1. Strong foundation in Physics, Chemistry, Maths\n2. Solve previous years' papers\n3. Time management during exam\n4. Regular practice and revision\n5. Aim for consistent scoring",
  neet: "NEET Preparation:\n1. Focus on Biology - High weightage\n2. Chemistry covers all chapters\n3. Physics needs conceptual clarity\n4. Practice NCERT thoroughly\n5. Mock tests are crucial",
  colleges: "Top Engineering Colleges:\n- IITs (JEE Advanced)\n- NITs (JEE Main)\n- BITS Pilani\n- IIIT Delhi\n- Top state colleges\n\nCheck placements and campus culture!",
  careers: "Career Paths After 12th:\n📐 Engineering - IIT, NIT, BITS\n🩺 Medicine - AIIMS, Medical colleges\n⚖️ Law - CLAT, NLU\n📊 Commerce - CA, CS, MBA\n📚 Humanities - IAS, Journalism",
  counselling: "College Counselling Process:\n1. Merit-based admission\n2. Choice filling in order of preference\n3. Allocation based on marks and availability\n4. Document verification\n5. Final admission confirmation",
  default: "Great question! I can help you with:\n- Stream selection\n- Exam preparation\n- College information\n- Career guidance\n- Admission process\n\nWhat specific topic interests you?"
};

/**
 * Initialize AI chat
 */
function initAI() {
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');

  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }
}

/**
 * Send message to AI
 */
function sendMessage() {
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');

  if (!input || !messages) return;

  const message = input.value.trim();
  if (!message) return;

  // Add user message
  addChatMessage(message, true);
  input.value = '';

  // Simulate AI response
  setTimeout(() => {
    const response = getAIResponse(message);
    addChatMessage(response, false);
  }, 600);
}

/**
 * Add message to chat
 */
function addChatMessage(message, isUser) {
  const messagesContainer = document.getElementById('chat-messages');
  if (!messagesContainer) return;

  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${isUser ? 'user' : 'ai'}`;

  const bubble = document.createElement('div');
  bubble.className = 'chat-message-bubble';
  bubble.textContent = message;

  messageDiv.appendChild(bubble);
  messagesContainer.appendChild(messageDiv);

  // Scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  // Add to history
  chatHistory.push({
    message: message,
    isUser: isUser,
    timestamp: new Date().toISOString()
  });
}

/**
 * Get AI response based on keywords
 */
function getAIResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  if (msg.includes('stream') || msg.includes('choose')) {
    return AI_RESPONSES.stream;
  } else if (msg.includes('jee') || msg.includes('engineering')) {
    return AI_RESPONSES.jee;
  } else if (msg.includes('neet') || msg.includes('medical') || msg.includes('doctor')) {
    return AI_RESPONSES.neet;
  } else if (msg.includes('college') || msg.includes('top')) {
    return AI_RESPONSES.colleges;
  } else if (msg.includes('career') || msg.includes('path') || msg.includes('job')) {
    return AI_RESPONSES.careers;
  } else if (msg.includes('counselling') || msg.includes('admission') || msg.includes('process')) {
    return AI_RESPONSES.counselling;
  } else {
    return AI_RESPONSES.default;
  }
}

/**
 * Ask predefined question
 */
function askQuestion(question) {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = question;
    sendMessage();
  }
}

/**
 * Clear chat history
 */
function clearChat() {
  const messagesContainer = document.getElementById('chat-messages');
  if (messagesContainer) {
    messagesContainer.innerHTML = '<div class="chat-message"><div class="chat-message-bubble">Hi! I\'m your AI counsellor. What would you like to know about?</div></div>';
  }
  chatHistory = [];
}

// Initialize AI on page load
document.addEventListener('DOMContentLoaded', initAI);
