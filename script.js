
// ========================================
// CAREER COMPASS - MAIN JAVASCRIPT
// ========================================


// 1. CAREER DATABASE

const careers = {
  technology: {
    icon: "💻",
    title: "Technology & IT",
    jobs: ["Software Developer", "AI Engineer", "Cybersecurity Analyst"],
    description: "Explore computers, software, artificial intelligence and technology.",
    skills: ["Python", "JavaScript", "Problem Solving", "Computer Fundamentals"],
    roadmap: "Learn computer basics → Learn programming → Build projects → Explore AI or cybersecurity.",
    videos: [
      ["JavaScript Beginner Course", "https://www.youtube.com/watch?v=PkZNo7MFNFg"],
      ["Python Beginner Course", "https://www.youtube.com/watch?v=rfscVS0vtbw"]
    ]
  },

  creative: {
    icon: "🎨",
    title: "Creative & Design",
    jobs: ["Graphic Designer", "UI/UX Designer", "Animator"],
    description: "Use your imagination to create digital designs and visual experiences.",
    skills: ["Creativity", "Canva", "Figma", "Design Principles"],
    roadmap: "Learn design basics → Practise Canva → Learn Figma → Build a portfolio.",
    videos: [
      ["Figma Tutorials", "https://www.youtube.com/results?search_query=Figma+beginner+tutorial"],
      ["Graphic Design Tutorials", "https://www.youtube.com/results?search_query=graphic+design+beginner+course"]
    ]
  },

  healthcare: {
    icon: "🩺",
    title: "Healthcare & Medical",
    jobs: ["Doctor", "Nurse", "Medical Lab Technician"],
    description: "Help people improve their health through medical and healthcare services.",
    skills: ["Biology", "Communication", "Observation", "Scientific Knowledge"],
    roadmap: "Study relevant science subjects → Research eligible courses → Complete required qualifications and training.",
    videos: [
      ["Medical Career Guidance", "https://www.youtube.com/results?search_query=medical+career+guidance+for+students"],
      ["Biology Learning", "https://www.youtube.com/results?search_query=biology+lessons+for+beginners"]
    ]
  },

  business: {
    icon: "📊",
    title: "Business & Management",
    jobs: ["Entrepreneur", "Business Analyst", "Marketing Manager"],
    description: "Explore business, finance, leadership and management.",
    skills: ["Communication", "Leadership", "Marketing", "Financial Basics"],
    roadmap: "Learn business basics → Improve communication → Explore finance or marketing → Practise with projects.",
    videos: [
      ["Business Fundamentals", "https://www.youtube.com/results?search_query=business+management+for+beginners"],
      ["Digital Marketing", "https://www.youtube.com/results?search_query=digital+marketing+beginner+course"]
    ]
  },

  education: {
    icon: "📚",
    title: "Education & Teaching",
    jobs: ["Teacher", "Professor", "Educational Trainer"],
    description: "Share knowledge and help students achieve their goals.",
    skills: ["Communication", "Subject Knowledge", "Patience", "Presentation"],
    roadmap: "Choose a subject → Complete relevant education → Obtain required teaching qualifications → Gain experience.",
    videos: [
      ["Teaching Career Guidance", "https://www.youtube.com/results?search_query=teaching+career+guidance"],
      ["Communication Skills", "https://www.youtube.com/results?search_query=communication+skills+course"]
    ]
  },

  public: {
    icon: "🏛️",
    title: "Government & Public Service",
    jobs: ["Civil Servant", "Government Officer", "Public Administrator"],
    description: "Contribute to public welfare and work in public administration.",
    skills: ["General Knowledge", "Reasoning", "Communication", "Current Affairs"],
    roadmap: "Complete required education → Explore eligible exams → Prepare relevant subjects → Apply when eligible.",
    videos: [
      ["Government Exam Guidance", "https://www.youtube.com/results?search_query=government+exam+preparation+India"],
      ["National Career Service", "https://www.youtube.com/channel/UC67PKUJUWojcAwR5TBnocdw"]
    ]
  }
};


// 2. QUIZ QUESTIONS

const questions = [
  {
    question: "1. What activity do you enjoy most?",
    options: [
      ["Technology and computers", "technology"],
      ["Drawing, designing and creating", "creative"],
      ["Helping people and caring for others", "healthcare"],
      ["Business and managing things", "business"],
      ["Teaching and explaining", "education"],
      ["Serving society and the country", "public"]
    ]
  },
  {
    question: "2. Which subject interests you?",
    options: [
      ["Mathematics and Computer Science", "technology"],
      ["Art and Design", "creative"],
      ["Biology and Science", "healthcare"],
      ["Economics and Commerce", "business"],
      ["Languages and Literature", "education"],
      ["Social Science and Civics", "public"]
    ]
  },
  {
    question: "3. What is your biggest strength?",
    options: [
      ["Logical thinking and problem solving", "technology"],
      ["Creativity and imagination", "creative"],
      ["Patience and caring", "healthcare"],
      ["Leadership and communication", "business"],
      ["Explaining things clearly", "education"],
      ["Responsibility and decision making", "public"]
    ]
  },
  {
    question: "4. Which work would you prefer?",
    options: [
      ["Developing software", "technology"],
      ["Creating visual content", "creative"],
      ["Working in hospitals or laboratories", "healthcare"],
      ["Running a business", "business"],
      ["Working in a school or college", "education"],
      ["Working in public administration", "public"]
    ]
  },
  {
    question: "5. What motivates you?",
    options: [
      ["Inventing new technology", "technology"],
      ["Expressing ideas creatively", "creative"],
      ["Making people healthier", "healthcare"],
      ["Building something successful", "business"],
      ["Helping others learn", "education"],
      ["Making a difference in society", "public"]
    ]
  }
];


// 3. GENERATE QUIZ AUTOMATICALLY

function loadQuestions() {
  const container = document.getElementById("questions");

  questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "question";

    const heading = document.createElement("h3");
    heading.textContent = q.question;
    card.appendChild(heading);

    q.options.forEach(([label, value], optionIndex) => {
      const wrapper = document.createElement("label");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "q" + index;
      radio.value = value;
      radio.required = optionIndex === 0;

      wrapper.appendChild(radio);
      wrapper.appendChild(document.createTextNode(label));
      card.appendChild(wrapper);
    });

    container.appendChild(card);
  });
}

loadQuestions();


// 4. LOCAL STORAGE FUNCTIONS

function getData(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}


// 5. SUBMIT QUIZ AND CALCULATE SCORES

document.getElementById("careerForm")
.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const education = document.getElementById("education").value;
  const age = Number(document.getElementById("age").value);

  if (!name || !education || age < 10 || age > 100) {
    alert("Please enter valid student details.");
    return;
  }

  const scores = {
    technology: 0,
    creative: 0,
    healthcare: 0,
    business: 0,
    education: 0,
    public: 0
  };

  for (let i = 0; i < questions.length; i++) {

    const answer = document.querySelector(
      `input[name="q${i}"]:checked`
    );

    if (!answer) {
      alert("Please answer every question.");
      return;
    }

    scores[answer.value]++;
  }

  const ranked = Object.entries(scores)
    .filter(([key, score]) => score > 0)
    .sort((a, b) => b[1] - a[1]);

  const profile = {
    name,
    education,
    age
  };

  saveData("careerProfile", profile);

  const attempt = {
    date: new Date().toLocaleDateString(),
    topCareer: careers[ranked[0][0]].title,
    scores
  };

  const history = getData("careerHistory", []);
  history.push(attempt);
  saveData("careerHistory", history);

  showResults(name, ranked);

  updateDashboard();

  document.getElementById("results").hidden = false;

  document.getElementById("results").scrollIntoView({
    behavior: "smooth"
  });
});


// 6. DISPLAY CAREER RECOMMENDATIONS

function showResults(name, ranked) {

  document.getElementById("welcome").textContent =
    "Amazing work, " + name + "! 🎉";

  const container = document.getElementById("careerCards");
  container.innerHTML = "";

  ranked.slice(0, 3).forEach(([category, score]) => {

    const career = careers[category];
    const percentage = Math.round(score / questions.length * 100);

    const card = document.createElement("article");
    card.className = "career-card";

    const heading = document.createElement("h3");
    heading.textContent = career.icon + " " + career.title;

    const match = document.createElement("span");
    match.className = "match";
    match.textContent = percentage + "% quiz match";

    const description = document.createElement("p");
    description.textContent = career.description;

    const jobsHeading = document.createElement("h4");
    jobsHeading.textContent = "Career options";

    const jobsList = document.createElement("ul");

    career.jobs.forEach(job => {
      const li = document.createElement("li");
      li.textContent = job;
      jobsList.appendChild(li);
    });

    const skillsHeading = document.createElement("h4");
    skillsHeading.textContent = "Skills to learn";

    const skillsList = document.createElement("ul");

    career.skills.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      skillsList.appendChild(li);
    });

    const roadmapHeading = document.createElement("h4");
    roadmapHeading.textContent = "Your learning roadmap";

    const roadmap = document.createElement("p");
    roadmap.textContent = career.roadmap;

    const videoHeading = document.createElement("h4");
    videoHeading.textContent = "Recommended YouTube videos";

    const videoList = document.createElement("ul");

    career.videos.forEach(([title, url]) => {
      const li = document.createElement("li");
      const link = document.createElement("a");

      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = title;

      li.appendChild(link);
      videoList.appendChild(li);
    });

    const saveButton = document.createElement("button");
    saveButton.className = "save-btn";
    saveButton.textContent = "♡ Save Career";

    saveButton.addEventListener("click", () => {
      saveCareer(category);
      saveButton.textContent = "♥ Saved!";
    });

    card.append(
      heading,
      match,
      description,
      jobsHeading,
      jobsList,
      skillsHeading,
      skillsList,
      roadmapHeading,
      roadmap,
      videoHeading,
      videoList,
      saveButton
    );

    container.appendChild(card);
  });

  updateCertificate(name);
}


// 7. SAVE FAVOURITE CAREERS

function saveCareer(category) {

  const saved = getData("savedCareers", []);

  if (!saved.includes(category)) {
    saved.push(category);
    saveData("savedCareers", saved);
  }

  updateDashboard();
}


// 8. STUDENT DASHBOARD

function updateDashboard() {

  const profile = getData("careerProfile", null);
  const history = getData("careerHistory", []);
  const saved = getData("savedCareers", []);

  const profileBox = document.getElementById("profileInfo");

  if (profile) {
    profileBox.textContent =
      `${profile.name} | ${profile.education} | Age: ${profile.age}`;
  } else {
    profileBox.textContent = "No profile saved yet.";
  }

  document.getElementById("quizCount").textContent =
    history.length;

  document.getElementById("lastCareer").textContent =
    history.length
      ? history[history.length - 1].topCareer
      : "Not yet available";

  const savedBox = document.getElementById("savedCareers");
  savedBox.innerHTML = "";

  if (!saved.length) {
    savedBox.textContent = "No saved careers yet.";
  } else {
    saved.forEach(category => {
      const item = document.createElement("p");
      item.textContent =
        careers[category].icon + " " + careers[category].title;
      savedBox.appendChild(item);
    });
  }
}

updateDashboard();


// 9. EDIT PROFILE

function editProfile() {

  const profile = getData("careerProfile", null);

  if (!profile) {
    document.getElementById("quiz").scrollIntoView({
      behavior: "smooth"
    });
    return;
  }

  document.getElementById("studentName").value = profile.name;
  document.getElementById("education").value = profile.education;
  document.getElementById("age").value = profile.age;

  document.getElementById("quiz").scrollIntoView({
    behavior: "smooth"
  });
}


// 10. RETAKE QUIZ

function restartQuiz() {

  document.getElementById("careerForm").reset();

  document.getElementById("results").hidden = true;

  document.querySelectorAll(
    '#questions input[type="radio"]'
  ).forEach(input => input.checked = false);

  document.getElementById("quiz").scrollIntoView({
    behavior: "smooth"
  });
}


// 11. CERTIFICATE GENERATOR

function updateCertificate(name) {

  document.getElementById("certName").textContent = name;

  document.getElementById("certDate").textContent =
    "Completed on " + new Date().toLocaleDateString();
}

function downloadCertificate() {

  const profile = getData("careerProfile", null);
  const history = getData("careerHistory", []);

  if (!profile || !history.length) {
    alert("Please complete the career quiz first!");
    return;
  }

  updateCertificate(profile.name);

  window.print();
}


// 12. CAREER CHATBOT

const chatAnswers = [
  {
    words: ["software", "developer", "coding", "programming", "computer"],
    answer: "💻 To explore software development, start with HTML, CSS and JavaScript. Then learn Python or Java, practise problem solving and build small projects."
  },
  {
    words: ["ai", "artificial intelligence", "machine learning"],
    answer: "🤖 AI careers involve mathematics, programming and data. Start with Python, basic statistics and machine learning concepts."
  },
  {
    words: ["doctor", "medical", "healthcare", "nurse"],
    answer: "🩺 Healthcare offers many careers. Explore medicine, nursing, pharmacy and laboratory sciences. Check the official eligibility and entrance requirements for each course."
  },
  {
    words: ["design", "creative", "drawing", "artist"],
    answer: "🎨 Explore graphic design, animation and UI/UX design. Start with design principles and practise tools such as Canva and Figma."
  },
  {
    words: ["business", "entrepreneur", "management"],
    answer: "📊 Business careers include entrepreneurship, marketing, finance and management. Develop communication, leadership and analytical skills."
  },
  {
    words: ["teacher", "teaching", "education"],
    answer: "📚 Teaching can be a rewarding career. Choose a subject you enjoy and research the required degrees and teaching qualifications."
  },
  {
    words: ["government", "upsc", "kpsc", "ssc", "bank"],
    answer: "🏛️ Government careers include civil services, banking and public administration. Check eligibility, age limits and exam notifications on official websites."
  },
  {
    words: ["skill", "learn", "course"],
    answer: "🌟 Useful skills include communication, digital literacy, critical thinking, teamwork and problem solving. Choose technical skills based on your preferred career."
  },
  {
    words: ["hello", "hi", "hey"],
    answer: "Hello! 👋 Welcome to Career Compass. Ask me about careers, courses, skills or learning roadmaps."
  }
];

function getBotReply(message) {

  const text = message.toLowerCase();

  for (const item of chatAnswers) {

    if (item.words.some(word => text.includes(word))) {
      return item.answer;
    }
  }

  return "🌈 I can help with technology, AI, design, healthcare, business, teaching and government careers. Try asking about one of these areas!";
}

function addMessage(message, sender) {

  const box = document.getElementById("chatMessages");
  const bubble = document.createElement("div");

  bubble.className =
    sender === "user" ? "user-message" : "bot-message";

  bubble.textContent = message;

  box.appendChild(bubble);
  box.scrollTop = box.scrollHeight;
}

document.getElementById("chatForm")
.addEventListener("submit", function(event) {

  event.preventDefault();

  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    addMessage(getBotReply(message), "bot");
  }, 300);
});

function quickAsk(message) {
  addMessage(message, "user");

  setTimeout(() => {
    addMessage(getBotReply(message), "bot");
  }, 300);
}


// 13. LANGUAGE SELECTION

const translations = {
  en: {
    "Home": "Home",
    "Dashboard": "Dashboard",
    "Career Quiz": "Career Quiz",
    "Learn": "Learn"
  },

  hi: {
    "Home": "होम",
    "Dashboard": "डैशबोर्ड",
    "Career Quiz": "करियर क्विज़",
    "Learn": "सीखें"
  },

  kn: {
    "Home": "ಮುಖಪುಟ",
    "Dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "Career Quiz": "ವೃತ್ತಿ ರಸಪ್ರಶ್ನೆ",
    "Learn": "ಕಲಿಯಿರಿ"
  }
};

document.getElementById("language")
.addEventListener("change", function() {

  const language = this.value;

  document.querySelectorAll("nav a").forEach(link => {

    const original = link.getAttribute("data-en");

    link.textContent =
      translations[language][original] || original;
  });

});