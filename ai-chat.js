document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('AI-Chat-toggle');
    const chatWindow = document.getElementById('AI-Chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle chat window visibility
    chatToggle.addEventListener('click', () => {
        chatWindow.style.display = 'flex';
        // Add welcome message on first open
        if (chatMessages.children.length === 0) {
            addBotMessage("Hi! I'm Alex's AI assistant. Ask me about his projects, skills, or experience!");
        }
    });

    closeChat.addEventListener('click', () => {
        chatWindow.style.display = 'none';
    });

    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);

    // Send message on Enter key
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const message = userInput.value.trim();
        
        if (message === '') return;

        // Add user message to chat
        addUserMessage(message);
        
        // Clear input
        userInput.value = '';

        // Show typing indicator
        showTypingIndicator();

        // Get bot response after a short delay (simulates thinking)
        setTimeout(() => {
            hideTypingIndicator();
            const response = getBotResponse(message);
            addBotMessage(response);
        }, 1000);
    }

    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'user-message');
        messageDiv.innerHTML = `<p>${escapeHtml(message)}</p>`;
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }

    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'bot-message');
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('typing-indicator');
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        chatMessages.appendChild(typingDiv);
        scrollToBottom();
    }

    function hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Simple AI response system
    function getBotResponse(userMessage) {
        const message = userMessage.toLowerCase();

        // Projects
        if (message.includes('project')) {
            return "Alex has worked on <b>Warriors Romania</b>, a website for a CS2 community, and this <b>Portfolio Website</b>. You can check them out in the Projects section!, I'm also made by Alex!";
        }
        
        // Skills
        if (message.includes('skill') || message.includes('what can') || message.includes('know')) {
            return "Alex is skilled in <b>HTML, CSS, JavaScript, Python, Machine Learning, and AI</b>. He's currently a 2nd-year Computer Science student!";
        }

        // Contact
        if (message.includes('contact') || message.includes('email') || message.includes('reach')) {
            return "You can contact Alex via email at <b>adiaconescu791@gmail.com</b> or connect on <a href='https://www.linkedin.com/in/alexxxz/' target='_blank'>LinkedIn</a>!";
        }

        // About
        if (message.includes('who') || message.includes('about') || message.includes('tell me')) {
            return "Alex is a <b>2nd-year Computer Science student</b> passionate about AI and software development. He's exploring the intersection of AI and web technologies!";
        }

        // GitHub
        if (message.includes('github') || message.includes('code')) {
            return "Check out Alex's code on <a href='https://github.com/ceiut' target='_blank'>GitHub</a>!";
        }

        // AI/ML
        if (message.includes('ai') || message.includes('machine learning') || message.includes('ml')) {
            return "Alex is passionate about <b>AI and Machine Learning</b>! He's actively learning and building projects in this space.";
        }

        // Greetings
        if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
            return "Hey there! 👋 How can I help you learn more about Alex?";
        }

        // Thanks
        if (message.includes('thank') || message.includes('thanks')) {
            return "You're welcome! Let me know if you have any other questions! 😊";
        }
        if (message.includes('bye') || message.includes('goodbye')) {
            return "Goodbye! Have a great day! 👋";
        }
        if (message.includes('help')) {
            return "Sure! You can ask me about Alex's <b>projects</b>, <b>skills</b>, <b>experience</b>, <b>education</b>, <b>hobbies</b>, <b>future plans</b>, <b>location</b>, <b>availability</b>, <b>languages</b>, and <b>age</b>! ";
        }
        if (message.includes('experience')) {
            return "Alex has experience in <b>web development</b> and is passionate about <b>AI and Machine Learning</b>. He's continuously learning and building new projects!";
        }
        if (message.includes('education') || message.includes('study')) {
            return "Alex is currently a <b>2nd-year Computer Science student</b>, focusing on AI and software development!";
        }
        if (message.includes('hobby') || message.includes('interests')) {
            return "Alex enjoys <b>gaming</b>, <b>reading</b>, and exploring new technologies in his free time!";
        }
        if (message.includes('future plans') || message.includes('goals')) {
            return "Alex aims to specialize in <b>AI and Machine Learning</b> and hopes to contribute to innovative projects in the tech industry!";
        }
        if (message.includes('location') || message.includes('where')) {
            return "Alex is based in <b>Birmingham</b> and is open to remote opportunities!";
        }
        if (message.includes('availability') || message.includes('hire')) {
            return "Alex is currently open to <b>internship</b> and <b>job opportunities</b>. Feel free to reach out via email or LinkedIn!";
        }
        if (message.includes('languages')) {
            return "Alex is proficient in <b>English</b> and <b>Romanian</b>.";
        }
        if (message.includes('age') || message.includes('birthday')) {
            return "Alex is currently <b>20 years old</b>. His birthday is on <b>July 19, 2005</b>!";
        }
        
        
        return "I'm not sure about that. You can ask me about Alex's <b>projects</b>, <b>skills</b>, <b>experience</b>, or <b>contact info</b>!";
    }
});
