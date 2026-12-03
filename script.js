// =====================================
// MedClarity AI - JavaScript
// =====================================

// Chatbot responses in six languages
const responses = {
    english: {
        fever: "Fever can occur when your body is responding to an infection. Rest, drink enough water, and seek medical advice if symptoms are severe or persistent.",
        headache: "Headaches can have many causes, including stress, dehydration, or lack of sleep. Rest and drink water. Seek medical advice if the headache is severe or unusual.",
        water: "Water helps regulate body temperature, transport nutrients, and support digestion. Drink water regularly throughout the day.",
        health: "Good health includes balanced nutrition, regular physical activity, enough sleep, and mental well-being.",
        cough: "A cough can happen because of irritation or infection. Drink fluids and rest. Seek medical advice if it persists or becomes severe.",
        cold: "A common cold may cause a runny nose, sneezing, and congestion. Rest and drink fluids. Seek medical advice if symptoms worsen.",
        sleep: "Good sleep supports memory, concentration, and general health. Try to maintain a regular sleep schedule.",
        nutrition: "Balanced nutrition includes fruits, vegetables, grains, protein foods, and healthy fats.",
        exercise: "Regular physical activity supports heart health, muscles, and general well-being. Choose activities suitable for your age and ability.",
        digestion: "Digestion helps your body break down food and absorb nutrients. Eating a balanced diet and drinking water support digestion.",
        heart: "The heart pumps blood throughout the body, delivering oxygen and nutrients to tissues.",
        lungs: "The lungs help you breathe by bringing oxygen into the body and removing carbon dioxide."
    },

    kannada: {
        fever: "ಜ್ವರವು ಸೋಂಕಿಗೆ ದೇಹ ಪ್ರತಿಕ್ರಿಯಿಸುವಾಗ ಉಂಟಾಗಬಹುದು. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ. ಲಕ್ಷಣಗಳು ತೀವ್ರವಾಗಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        headache: "ತಲೆನೋವು ಒತ್ತಡ, ನೀರಿನ ಕೊರತೆ ಅಥವಾ ನಿದ್ರೆಯ ಕೊರತೆಯಿಂದ ಉಂಟಾಗಬಹುದು. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ನೀರು ಕುಡಿಯಿರಿ.",
        water: "ನೀರು ದೇಹದ ಉಷ್ಣತೆಯನ್ನು ನಿಯಂತ್ರಿಸಲು, ಪೋಷಕಾಂಶಗಳನ್ನು ಸಾಗಿಸಲು ಮತ್ತು ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        health: "ಉತ್ತಮ ಆರೋಗ್ಯಕ್ಕೆ ಸಮತೋಲಿತ ಆಹಾರ, ವ್ಯಾಯಾಮ, ಸಾಕಷ್ಟು ನಿದ್ರೆ ಮತ್ತು ಮಾನಸಿಕ ಯೋಗಕ್ಷೇಮ ಮುಖ್ಯ.",
        cough: "ಕೆಮ್ಮು ಕಿರಿಕಿರಿ ಅಥವಾ ಸೋಂಕಿನಿಂದ ಉಂಟಾಗಬಹುದು. ದ್ರವಗಳನ್ನು ಕುಡಿಯಿರಿ ಮತ್ತು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.",
        cold: "ಸಾಮಾನ್ಯ ಶೀತದಿಂದ ಮೂಗು ಸೋರುವುದು ಮತ್ತು ಸೀನುವುದು ಉಂಟಾಗಬಹುದು. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.",
        sleep: "ಉತ್ತಮ ನಿದ್ರೆ ನೆನಪಿನ ಶಕ್ತಿ, ಏಕಾಗ್ರತೆ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        nutrition: "ಸಮತೋಲಿತ ಆಹಾರದಲ್ಲಿ ಹಣ್ಣುಗಳು, ತರಕಾರಿಗಳು, ಧಾನ್ಯಗಳು ಮತ್ತು ಪ್ರೋಟೀನ್ ಆಹಾರಗಳು ಇರಬೇಕು.",
        exercise: "ನಿಯಮಿತ ದೈಹಿಕ ಚಟುವಟಿಕೆ ಹೃದಯ ಮತ್ತು ಸ್ನಾಯುಗಳ ಆರೋಗ್ಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        digestion: "ಜೀರ್ಣಕ್ರಿಯೆಯು ಆಹಾರವನ್ನು ಒಡೆಯಲು ಮತ್ತು ಪೋಷಕಾಂಶಗಳನ್ನು ಹೀರಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        heart: "ಹೃದಯವು ದೇಹದಾದ್ಯಂತ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತದೆ.",
        lungs: "ಶ್ವಾಸಕೋಶಗಳು ಆಮ್ಲಜನಕವನ್ನು ದೇಹಕ್ಕೆ ಒದಗಿಸಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಹೊರಹಾಕಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."
    },

    hindi: {
        fever: "बुखार तब हो सकता है जब शरीर किसी संक्रमण से लड़ रहा हो। आराम करें और पर्याप्त पानी पिएं।",
        headache: "सिरदर्द तनाव, पानी की कमी या नींद की कमी से हो सकता है। आराम करें और पानी पिएं।",
        water: "पानी शरीर का तापमान नियंत्रित करने और पाचन में मदद करता है।",
        health: "अच्छे स्वास्थ्य के लिए संतुलित भोजन, व्यायाम, पर्याप्त नींद और मानसिक स्वास्थ्य जरूरी हैं।",
        cough: "खांसी जलन या संक्रमण के कारण हो सकती है। तरल पदार्थ पिएं और आराम करें।",
        cold: "सामान्य सर्दी में नाक बहना और छींक आना हो सकता है। आराम करें।",
        sleep: "अच्छी नींद याददाश्त, एकाग्रता और स्वास्थ्य के लिए जरूरी है।",
        nutrition: "संतुलित आहार में फल, सब्जियां, अनाज और प्रोटीन शामिल होते हैं।",
        exercise: "नियमित शारीरिक गतिविधि हृदय और मांसपेशियों के स्वास्थ्य में मदद करती है।",
        digestion: "पाचन शरीर को भोजन तोड़ने और पोषक तत्वों को अवशोषित करने में मदद करता है।",
        heart: "हृदय पूरे शरीर में रक्त पंप करता है।",
        lungs: "फेफड़े शरीर में ऑक्सीजन लाने और कार्बन डाइऑक्साइड बाहर निकालने में मदद करते हैं।"
    },

    tamil: {
        fever: "தொற்றுக்கு உடல் எதிர்வினையாற்றும்போது காய்ச்சல் ஏற்படலாம். ஓய்வெடுத்து போதுமான தண்ணீர் குடிக்கவும்.",
        headache: "மன அழுத்தம், நீர்ச்சத்து குறைவு அல்லது தூக்கமின்மை காரணமாக தலைவலி ஏற்படலாம்.",
        water: "உடல் வெப்பநிலையை கட்டுப்படுத்தவும் செரிமானத்திற்கும் தண்ணீர் உதவுகிறது.",
        health: "நல்ல ஆரோக்கியத்திற்கு சமச்சீர் உணவு, உடற்பயிற்சி மற்றும் போதுமான தூக்கம் முக்கியம்.",
        cough: "எரிச்சல் அல்லது தொற்று காரணமாக இருமல் ஏற்படலாம். ஓய்வெடுத்து திரவங்களை குடிக்கவும்.",
        cold: "சாதாரண சளியால் மூக்கு ஒழுகுதல் மற்றும் தும்மல் ஏற்படலாம்.",
        sleep: "நல்ல தூக்கம் நினைவாற்றல் மற்றும் உடல் நலத்திற்கு உதவுகிறது.",
        nutrition: "சமச்சீர் உணவில் பழங்கள், காய்கறிகள், தானியங்கள் மற்றும் புரதம் இருக்க வேண்டும்.",
        exercise: "தொடர்ச்சியான உடற்பயிற்சி இதயம் மற்றும் தசைகளின் ஆரோக்கியத்திற்கு உதவுகிறது.",
        digestion: "செரிமானம் உணவை உடைத்து ஊட்டச்சத்துக்களை உறிஞ்ச உதவுகிறது.",
        heart: "இதயம் உடல் முழுவதும் இரத்தத்தை செலுத்துகிறது.",
        lungs: "நுரையீரல் ஆக்ஸிஜனை உடலுக்குள் கொண்டு வந்து கார்பன் டைஆக்சைடை வெளியேற்றுகிறது."
    },

    telugu: {
        fever: "శరీరం ఇన్ఫెక్షన్‌కు ప్రతిస్పందించినప్పుడు జ్వరం రావచ్చు. విశ్రాంతి తీసుకోండి మరియు తగినంత నీరు త్రాగండి.",
        headache: "ఒత్తిడి, నీటి కొరత లేదా నిద్రలేమి వల్ల తలనొప్పి రావచ్చు.",
        water: "నీరు శరీర ఉష్ణోగ్రతను నియంత్రించడానికి మరియు జీర్ణక్రియకు సహాయపడుతుంది.",
        health: "మంచి ఆరోగ్యానికి సమతుల్య ఆహారం, వ్యాయామం మరియు తగినంత నిద్ర అవసరం.",
        cough: "చికాకు లేదా ఇన్ఫెక్షన్ వల్ల దగ్గు రావచ్చు. విశ్రాంతి తీసుకోండి.",
        cold: "సాధారణ జలుబు వల్ల ముక్కు కారడం మరియు తుమ్ములు రావచ్చు.",
        sleep: "మంచి నిద్ర జ్ఞాపకశక్తి మరియు ఆరోగ్యానికి సహాయపడుతుంది.",
        nutrition: "సమతుల్య ఆహారంలో పండ్లు, కూరగాయలు, ధాన్యాలు మరియు ప్రోటీన్ ఉండాలి.",
        exercise: "క్రమమైన వ్యాయామం గుండె మరియు కండరాల ఆరోగ్యానికి సహాయపడుతుంది.",
        digestion: "జీర్ణక్రియ ఆహారాన్ని విచ్ఛిన్నం చేసి పోషకాలను గ్రహించడంలో సహాయపడుతుంది.",
        heart: "గుండె శరీరమంతా రక్తాన్ని పంపుతుంది.",
        lungs: "ఊపిరితిత్తులు ఆక్సిజన్‌ను లోపలికి తీసుకొని కార్బన్ డైఆక్సైడ్‌ను బయటకు పంపుతాయి."
    },

    malayalam: {
        fever: "അണുബാധയോട് ശരീരം പ്രതികരിക്കുമ്പോൾ പനി ഉണ്ടാകാം. വിശ്രമിക്കുകയും ആവശ്യത്തിന് വെള്ളം കുടിക്കുകയും ചെയ്യുക.",
        headache: "സമ്മർദ്ദം, വെള്ളത്തിന്റെ കുറവ് അല്ലെങ്കിൽ ഉറക്കക്കുറവ് തലവേദനയ്ക്ക് കാരണമാകാം.",
        water: "ശരീര താപനില നിയന്ത്രിക്കാനും ദഹനത്തിനും വെള്ളം സഹായിക്കുന്നു.",
        health: "നല്ല ആരോഗ്യത്തിന് സമീകൃത ഭക്ഷണം, വ്യായാമം, മതിയായ ഉറക്കം എന്നിവ ആവശ്യമാണ്.",
        cough: "അസഹിഷ്ണുതയോ അണുബാധയോ മൂലം ചുമ ഉണ്ടാകാം. വിശ്രമിക്കുകയും ദ്രാവകങ്ങൾ കുടിക്കുകയും ചെയ്യുക.",
        cold: "സാധാരണ ജലദോഷം മൂക്കൊലിപ്പിനും തുമ്മലിനും കാരണമാകാം.",
        sleep: "നല്ല ഉറക്കം ഓർമ്മശക്തിക്കും ആരോഗ്യത്തിനും സഹായിക്കുന്നു.",
        nutrition: "സമീകൃത ഭക്ഷണത്തിൽ പഴങ്ങൾ, പച്ചക്കറികൾ, ധാന്യങ്ങൾ, പ്രോട്ടീൻ എന്നിവ ഉൾപ്പെടുന്നു.",
        exercise: "പതിവായ വ്യായാമം ഹൃദയത്തിന്റെയും പേശികളുടെയും ആരോഗ്യത്തിന് സഹായിക്കുന്നു.",
        digestion: "ദഹനം ഭക്ഷണം വിഘടിപ്പിച്ച് പോഷകങ്ങൾ ആഗിരണം ചെയ്യാൻ സഹായിക്കുന്നു.",
        heart: "ഹൃദയം ശരീരമാകെ രക്തം പമ്പ് ചെയ്യുന്നു.",
        lungs: "ശ്വാസകോശങ്ങൾ ഓക്സിജൻ അകത്തേക്ക് എടുക്കുകയും കാർബൺ ഡൈഓക്സൈഡ് പുറത്തേക്ക് വിടുകയും ചെയ്യുന്നു."
    }
};


// Find the correct topic from a question
function findTopic(message) {
    const text = message.toLowerCase();

    const keywords = {
        fever: ["fever", "temperature", "ಜ್ವರ", "बुखार", "காய்ச்சல்", "జ్వరం", "പനി"],
        headache: ["headache", "head pain", "ತಲೆನೋವು", "सिरदर्द", "தலைவலி", "తలనొప్పి", "തലവേദന"],
        water: ["water", "drink", "hydration", "ನೀರು", "पानी", "தண்ணீர்", "నీరు", "വെള്ളം"],
        health: ["health", "healthy", "ಆರೋಗ್ಯ", "स्वास्थ्य", "ஆரோக்கியம்", "ఆరోగ్యం", "ആരോഗ്യം"],
        cough: ["cough", "ಕೆಮ್ಮು", "खांसी", "இருமல்", "దగ్గు", "ചുമ"],
        cold: ["cold", "sneeze", "sneezing", "ಶೀತ", "सर्दी", "சளி", "జలుబు", "ജലദോഷം"],
        sleep: ["sleep", "insomnia", "ನಿದ್ರೆ", "नींद", "தூக்கம்", "నిద్ర", "ഉറക്കം"],
        nutrition: ["nutrition", "food", "diet", "ಆಹಾರ", "पोषण", "உணவு", "ఆహారం", "ഭക്ഷണം"],
        exercise: ["exercise", "workout", "fitness", "ವ್ಯಾಯಾಮ", "व्यायाम", "உடற்பயிற்சி", "వ్యాయామం", "വ്യായാമം"],
        digestion: ["digestion", "stomach", "digest", "ಜೀರ್ಣಕ್ರಿಯೆ", "पाचन", "செரிமானம்", "జీర్ణక్రియ", "ദഹനം"],
        heart: ["heart", "ಹೃದಯ", "दिल", "இதயம்", "గుండె", "ഹൃദയം"],
        lungs: ["lung", "lungs", "breathing", "ಶ್ವಾಸಕೋಶ", "फेफड़े", "நுரையீரல்", "ఊపిరితిత్తులు", "ശ്വാസകോശം"]
    };

    for (const topic in keywords) {
        if (keywords[topic].some(word => text.includes(word))) {
            return topic;
        }
    }

    return null;
}


// Get the selected language
function getSelectedLanguage() {
    const languageSelect = document.getElementById("chatLanguage");

    if (languageSelect) {
        return languageSelect.value.toLowerCase();
    }

    return "english";
}


// Create a chatbot reply
function getBotReply(message) {
    const language = getSelectedLanguage();
    const topic = findTopic(message);

    const selectedResponses = responses[language] || responses.english;

    if (topic && selectedResponses[topic]) {
        return selectedResponses[topic];
    }

    const fallback = {
        english: "I can help with general health information. Try asking about fever, headache, water, cough, cold, sleep, nutrition, exercise, digestion, heart, or lungs.",
        kannada: "ನಾನು ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಹುದು. ಜ್ವರ, ತಲೆನೋವು, ನೀರು, ಕೆಮ್ಮು ಅಥವಾ ನಿದ್ರೆಯ ಬಗ್ಗೆ ಕೇಳಿ.",
        hindi: "मैं सामान्य स्वास्थ्य जानकारी में मदद कर सकता हूँ। बुखार, सिरदर्द, पानी, खांसी या नींद के बारे में पूछें।",
        tamil: "பொதுவான சுகாதார தகவல்களுக்கு நான் உதவ முடியும். காய்ச்சல், தலைவலி, தண்ணீர் அல்லது தூக்கம் பற்றி கேளுங்கள்.",
        telugu: "నేను సాధారణ ఆరోగ్య సమాచారంలో సహాయపడగలను. జ్వరం, తలనొప్పి, నీరు లేదా నిద్ర గురించి అడగండి.",
        malayalam: "പൊതുവായ ആരോഗ്യ വിവരങ്ങളിൽ എനിക്ക് സഹായിക്കാം. പനി, തലവേദന, വെള്ളം അല്ലെങ്കിൽ ഉറക്കം എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ."
    };

    return fallback[language] || fallback.english;
}


// Add a message to the chat window
function addMessage(message, sender) {
    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages) return;

    const messageElement = document.createElement("div");
    messageElement.classList.add("chat-message", sender);

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    messageElement.appendChild(paragraph);
    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Save chat history
function saveChatHistory() {
    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages) return;

    sessionStorage.setItem("medclarityChat", chatMessages.innerHTML);
}


// Load chat history
function loadChatHistory() {
    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages) return;

    const savedChat = sessionStorage.getItem("medclarityChat");

    if (savedChat) {
        chatMessages.innerHTML = savedChat;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}


// Send a chatbot message
function sendMessage() {
    const chatInput = document.getElementById("chatInput");

    if (!chatInput) return;

    const message = chatInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");
    chatInput.value = "";

    const reply = getBotReply(message);

    addMessage(reply, "bot");
    saveChatHistory();
}


// Clear chatbot history
function clearChat() {
    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages) return;

    chatMessages.innerHTML = "";
    sessionStorage.removeItem("medclarityChat");
}


// Suggested questions
function askQuestion(question) {
    const chatInput = document.getElementById("chatInput");

    if (!chatInput) return;

    chatInput.value = question;
    sendMessage();
}


// Set up chatbot buttons and restore history
document.addEventListener("DOMContentLoaded", function () {

    loadChatHistory();

    const sendButton = document.getElementById("sendButton");

    if (sendButton) {
        sendButton.addEventListener("click", sendMessage);
    }

    const chatInput = document.getElementById("chatInput");

    if (chatInput) {
        chatInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                sendMessage();
            }
        });
    }

    const clearButton = document.getElementById("clearChat");

    if (clearButton) {
        clearButton.addEventListener("click", clearChat);
    }

    document.querySelectorAll(".suggested-question").forEach(function (button) {
        button.addEventListener("click", function () {
            askQuestion(button.textContent.trim());
        });
    });

});