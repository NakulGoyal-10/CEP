// Translations Dictionary Object
const translations = {
  en: {
    nav_home: "Home",
    nav_learn: "Learn",
    nav_quiz: "Quiz",
    nav_report: "Report",
    hero_title: "Protect Your Digital Life",
    hero_desc: "Learn how to stay safe from online fraud, fake calls, and UPI scams.",
    start_learning: "Start Learning",
    report_fraud: "Report Fraud (1930)",
    learn_title: "Be Aware. Be Secure.",
    learn_desc: "Understand common threats and how to prevent them.",
    topic_upi: "UPI & Bank Frauds",
    topic_upi_desc: "Never share your PIN. Receiving money does NOT require a PIN.",
    topic_upi_b1: "Only enter PIN when sending money.",
    topic_upi_b2: "Ignore QR codes sent by strangers.",
    topic_calls: "Fake Calls & SMS",
    topic_calls_desc: "Scammers pretend to be from electricity board or bank.",
    topic_calls_b1: "Disconnect threatening calls.",
    topic_calls_b2: "Check official apps before paying overdue bills.",
    topic_passwords: "Strong Passwords",
    topic_passwords_desc: "Use a mix of letters, numbers, and symbols.",
    topic_passwords_b1: "Do not use your name or phone number.",
    topic_passwords_b2: "Use a different password for every account.",
    topic_jobs: "Fake Job Offers",
    topic_jobs_desc: "Scammers promise high-paying jobs but ask for a 'processing fee'.",
    topic_jobs_b1: "Legitimate companies NEVER ask for money to hire you.",
    topic_jobs_b2: "Do not click links offering 'Work from Home Data Entry' via SMS.",
    topic_social: "Social Media Identity Theft",
    topic_social_desc: "Hackers clone accounts and ask friends for emergency money.",
    topic_social_b1: "Lock your profile to strangers.",
    topic_social_b2: "Call your friend physically to verify before sending money.",
    topic_malware: "Malicious Links & Apps",
    topic_malware_desc: "Links promising free gifts or KYC updates actually install malware.",
    topic_malware_b1: "Never install APKs sent over WhatsApp.",
    topic_malware_b2: "Banks will never send a link to update KYC.",

    quiz_title: "Test Your Knowledge",
    quiz_q1: "Q1: You get an SMS saying your electricity will be disconnected tonight unless you call a given number. What do you do?",
    quiz_q1_o1: "Call the number immediately.",
    quiz_q1_o2: "Ignore it and block the sender. Check official bill.",
    quiz_q1_o3: "Reply to the SMS asking for details.",
    quiz_f1_correct: "Correct! Official boards do not send such threatening SMS from personal numbers.",
    quiz_f1_wrong: "Wrong! This is a classic scam.",
    
    quiz_q2: "Q2: You receive an email offering a job that pays ₹50,000/month for 2 hours of work. To start, you must pay an ₹800 registration fee. What should you do?",
    quiz_q2_o1: "Pay the fee, ₹800 is a small amount for a big job.",
    quiz_q2_o2: "Provide your bank details to show you are serious.",
    quiz_q2_o3: "Block them. Genuine employers never charge you money to join.",
    quiz_f2_correct: "Correct! Never pay money to get a job.",
    quiz_f2_wrong: "Wrong! You will lose your ₹800 and there is no job.",
    
    quiz_q3: "Q3: Your friend messages you on Facebook asking for ₹5000 urgently because they are at a hospital and their UPI is broken.",
    quiz_q3_o1: "Send the money immediately.",
    quiz_q3_o2: "Call their phone number directly to verify it's really them.",
    quiz_f3_correct: "Correct! Always verify by voice. Their account might be hacked.",
    quiz_f3_wrong: "Wrong! Hackers frequently impersonate people to steal money from friends.",

    report_title: "Cyber Fraud Reporting Center",
    report_desc: "Fill out the details of your incident here. We will compile an action plan for you to use when calling authorities.",
    form_type_label: "Type of Scam",
    form_type_default: "-- Select Scam Type --",
    form_type_upi: "UPI / Bank Fraud",
    form_type_call: "Fake Call / SMS Phishing",
    form_type_social: "Social Media / Job Scam",
    form_type_other: "Other",
    form_amount_label: "Amount Lost (₹) - Enter 0 if none",
    form_date_label: "Date of Incident",
    form_desc_label: "Brief Description (What happened?)",
    form_submit: "Generate Report Action Plan",
    plan_header: "Your Prepared Action Plan",
    plan_step1: "1. Do NOT panic. Keep screenshots of the transaction and description ready.",
    plan_step2: "2. Immediately call the National Helpline:",
    plan_step3: "3. Inform the operator of the following details:",
    plan_summary_type: "Scam Type: ",
    plan_summary_amount: "Amount Lost: ₹",
    plan_summary_date: "Date: ",
    plan_summary_desc: "Description: ",
    plan_step4: "4. Alternatively, lodge a complaint officially at cybercrime.gov.in.",
    footer_text: "Created for Digital Safety & Awareness. Stay Vigilant."
  },
  hi: {
    nav_home: "मुख्य पृष्ठ",
    nav_learn: "सीखें",
    nav_quiz: "प्रश्न-उत्तर",
    nav_report: "रिपोर्ट करें",
    hero_title: "अपने डिजिटल जीवन को सुरक्षित रखें",
    hero_desc: "ऑनलाइन धोखाधड़ी, फर्जी कॉल और यूपीआई(UPI) घोटालों से सुरक्षित रहने का तरीका जानें।",
    start_learning: "सीखना शुरू करें",
    report_fraud: "धोखाधड़ी रिपोर्ट (1930)",
    learn_title: "जागरूक रहें। सुरक्षित रहें।",
    learn_desc: "खतरों को समझें और उनसे कैसे बचें।",
    topic_upi: "UPI और बैंक धोखाधड़ी",
    topic_upi_desc: "अपना पिन कभी शेयर न करें। पैसे प्राप्त करने के लिए पिन की आवश्यकता नहीं होती।",
    topic_upi_b1: "पिन केवल पैसे भरते/भेजते समय डालें।",
    topic_upi_b2: "अजनबियों द्वारा भेजे गए QR कोड को स्कैन न करें।",
    topic_calls: "फर्जी कॉल और SMS",
    topic_calls_desc: "ठग बिजली विभाग या बैंक अधिकारी का नाटक करते हैं।",
    topic_calls_b1: "धमकी भरे कॉल तुरंत काट दें।",
    topic_calls_b2: "बिल भरने से पहले आधिकारिक ऐप चेक करें।",
    topic_passwords: "मजबूत पासवर्ड",
    topic_passwords_desc: "अक्षर, संख्या और प्रतीकों का उपयोग करें।",
    topic_passwords_b1: "पासवर्ड में अपना नाम या नंबर इस्तेमाल न करें।",
    topic_passwords_b2: "हर खाते के लिए अलग पासवर्ड रखें।",
    topic_jobs: "फर्जी नौकरी के घोटाले",
    topic_jobs_desc: "घोटालेबाज अधिक वेतन देने की बात करते हैं और 'प्रोसेसिंग फीस' मांगते हैं।",
    topic_jobs_b1: "असली कंपनियां नौकरी के लिए पैसे नहीं मांगती।",
    topic_jobs_b2: "मैसेज में आए नौकरी वाले लिंक पर क्लिक न करें।",
    topic_social: "सोशल मीडिया पहचान की चोरी",
    topic_social_desc: "हैकर्स नकली अकाउंट बनाकर आपके दोस्तों से पैसे मांगते हैं।",
    topic_social_b1: "अपनी प्रोफ़ाइल लॉक रखें।",
    topic_social_b2: "पैसे भेजने से पहले दोस्त को कॉल करके पूछ लें।",
    topic_malware: "खतरनाक लिंक और ऐप्स",
    topic_malware_desc: "केवाईसी(KYC) अपडेट के लिंक असल में वायरस होते हैं।",
    topic_malware_b1: "व्हाट्सएप(WhatsApp) पर आए ऐप्स(APK) इंस्टॉल न करें।",
    topic_malware_b2: "बैंक कभी KYC लिंक नहीं भेजते।",

    quiz_title: "अपने ज्ञान का परीक्षण करें",
    quiz_q1: "प्रश्न 1: आपको एक मैसेज आता है कि आज रात आपकी बिजली कटी जाएगी यदि आप कॉल नहीं करेंगे। आप क्या करेंगे?",
    quiz_q1_o1: "तुरंत नंबर पर कॉल करेंगे।",
    quiz_q1_o2: "उसे इग्नोर करेंगे। आधिकारिक बिल चेक करेंगे।",
    quiz_q1_o3: "विवरण मांगते हुए रिप्लाई करेंगे।",
    quiz_f1_correct: "सही! विभाग ऐसे धमकी भरे SMS नहीं भेजते।",
    quiz_f1_wrong: "गलत! यह एक क्लासिक घोटाला है।",

    quiz_q2: "प्रश्न 2: आपको ईमेल आता है कि ₹50,000 की नौकरी के लिए आपको बस ₹800 रजिस्ट्रेशन फी देनी है:",
    quiz_q2_o1: "फीस भर दूंगा, ₹800 छोटी रकम है।",
    quiz_q2_o2: "बैंक डिटेल्स भेज दूंगा।",
    quiz_q2_o3: "ब्लॉक कर दूंगा। असली कंपनियां पैसे नहीं मांगती।",
    quiz_f2_correct: "सही! कभी भी नौकरी पाने के लिए पैसे न दें।",
    quiz_f2_wrong: "गलत! आप पैसे खो देंगे और नौकरी नहीं मिलेगी।",

    quiz_q3: "प्रश्न 3: आपका दोस्त फेसबुक पर मैसेज करके कहता है कि वह अस्पताल में है और उसे ₹5000 चाहिए:",
    quiz_q3_o1: "तुरंत पैसे भेज दूंगा।",
    quiz_q3_o2: "पुष्टि करने के लिए उसे डायरेक्ट कॉल करूंगा।",
    quiz_f3_correct: "सही! हैकर्स दोस्तों का अकाउंट हैक करके पैसे मांगते हैं।",
    quiz_f3_wrong: "गलत! उनका अकाउंट हैक हो सकता है, हमेशा कॉल करें।",

    report_title: "साइबर धोखाधड़ी रिपोर्टिंग सेंटर",
    report_desc: "यहाँ जानकारी भरें। हम आपके लिए कॉल करने का एक प्लान तैयार करेंगे।",
    form_type_label: "घोटाले का प्रकार",
    form_type_default: "-- घोटाले का प्रकार चुनें --",
    form_type_upi: "UPI / बैंक धोखाधड़ी",
    form_type_call: "फर्जी कॉल / SMS",
    form_type_social: "सोशल मीडिया / फर्जी नौकरी",
    form_type_other: "अन्य",
    form_amount_label: "गंवाई गई राशि (₹) - यदि कुछ नहीं तो 0 लिखें",
    form_date_label: "घटना की तारीख",
    form_desc_label: "संक्षिप्त विवरण (क्या हुआ?)",
    form_submit: "रिपोर्ट एक्शन प्लान जनरेट करें",
    plan_header: "आपका एक्शन प्लान तैयार है",
    plan_step1: "1. घबराएं नहीं। ट्रांजेक्शन के स्क्रीनशॉट तैयार रखें।",
    plan_step2: "2. तुरंत नेशनल हेल्पलाइन पर कॉल करें:",
    plan_step3: "3. ऑपरेटर को निम्नलिखित जानकारी दें:",
    plan_summary_type: "घोटाले का प्रकार: ",
    plan_summary_amount: "गंवाई गई राशि: ₹",
    plan_summary_date: "तारीख: ",
    plan_summary_desc: "विवरण: ",
    plan_step4: "4. इसके अलावा cybercrime.gov.in पर भी शिकायत दर्ज करें।",
    footer_text: "डिजिटल सुरक्षा और जागरूकता के लिए बनाया गया। सतर्क रहें।"
  }
};

// Language Application Logic
function setLanguage(lang) {
  localStorage.setItem('preferredLang', lang);
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) langToggle.value = lang;
  
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      // Allow specific text to be placed inside placeholders if needed
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else if (el.tagName === 'OPTION') {
        el.textContent = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  // Specifically re-trigger form plan generation if it's currently showing
  const actionPlan = document.getElementById('action-plan-result');
  if (actionPlan && actionPlan.classList.contains('show')) {
      generateFormSummary(lang);
  }
}

function initLang() {
  const savedLang = localStorage.getItem('preferredLang') || 'en';
  setLanguage(savedLang);
  
  const toggle = document.getElementById('lang-toggle');
  if (toggle) {
    toggle.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });
  }
}

// Theme Application Logic
function toggleTheme() {
  const body = document.body;
  const isLight = body.classList.contains('light-mode');
  const icon = document.querySelector('.theme-toggle i');

  if (isLight) {
    body.classList.remove('light-mode');
    localStorage.setItem('theme', 'dark');
    icon.classList.remove('ph-moon');
    icon.classList.add('ph-sun');
  } else {
    body.classList.add('light-mode');
    localStorage.setItem('theme', 'light');
    icon.classList.remove('ph-sun');
    icon.classList.add('ph-moon');
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  const icon = document.querySelector('.theme-toggle i');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (icon) {
      icon.classList.remove('ph-sun');
      icon.classList.add('ph-moon');
    }
  }

  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.addEventListener('click', toggleTheme);
  }
}

// Logic for Quiz Page
function initQuizQuestions() {
  const quizBoxes = [1, 2, 3];
  
  quizBoxes.forEach(qNum => {
    const buttons = document.querySelectorAll(`.q${qNum}-btn`);
    const feedback = document.getElementById(`quiz-feedback-${qNum}`);
    
    if(buttons.length === 0) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Reset state for this question
        buttons.forEach(b => {
          b.classList.remove('correct', 'wrong');
          b.disabled = true; // prevent multi-click
        });
        
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        const lang = localStorage.getItem('preferredLang') || 'en';
        
        if (isCorrect) {
          btn.classList.add('correct');
          feedback.textContent = translations[lang][`quiz_f${qNum}_correct`];
          feedback.style.background = 'rgba(36, 161, 72, 0.2)';
          feedback.style.color = 'var(--success)';
          feedback.style.border = '1px solid var(--success)';
        } else {
          btn.classList.add('wrong');
          feedback.textContent = translations[lang][`quiz_f${qNum}_wrong`];
          feedback.style.background = 'rgba(250, 77, 86, 0.2)';
          feedback.style.color = 'var(--secondary)';
          feedback.style.border = '1px solid var(--secondary)';
          
          // Highlight correct answer automatically
          document.querySelector(`.q${qNum}-btn[data-correct="true"]`).classList.add('correct');
        }
        
        feedback.classList.add('show');
      });
    });
  });
}

// Report Generation Logic
function initReportForm() {
  const form = document.getElementById('cyber-report-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = localStorage.getItem('preferredLang') || 'en';
    generateFormSummary(lang);
  });
}

function generateFormSummary(lang) {
  const actionPlan = document.getElementById('action-plan-result');
  if(!actionPlan) return;

  const typeDropdown = document.getElementById('r-type');
  const typeText = typeDropdown.options[typeDropdown.selectedIndex].text;
  const amount = document.getElementById('r-amount').value || '0';
  const date = document.getElementById('r-date').value || 'Not provided';
  const desc = document.getElementById('r-desc').value || 'None';

  document.getElementById('plan-type').textContent = translations[lang]['plan_summary_type'] + typeText;
  document.getElementById('plan-amount').textContent = translations[lang]['plan_summary_amount'] + amount;
  document.getElementById('plan-date').textContent = translations[lang]['plan_summary_date'] + date;
  document.getElementById('plan-desc').textContent = translations[lang]['plan_summary_desc'] + desc;

  actionPlan.classList.add('show');
  
  // scroll to action plan
  actionPlan.scrollIntoView({ behavior: 'smooth' });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initTheme();
  initQuizQuestions();
  initReportForm();
});
