/* ======================================================
   SPECIAL PERSON - CORE APP LOGIC
   For Salman & Muhammad ❤️
   ====================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. QUESTIONS DATABASE ---
  const questions = [
    {
      id: 1,
      badge: "Sawall #1 👁️",
      text: "Kya salman ko Muhammad ki ankhen psnd hn?",
      hint: "Sachi Sachi Batao! 💕",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1, // 1 = Yes
      forbiddenOption: 2 // 2 = No is forbidden!
    },
    {
      id: 2,
      badge: "Sawall #2 💬",
      text: "Kya salman ko muhammad ki baton ko psnd krty hain?",
      hint: "Baatein toh bohot pyari hoti hain... ❤️",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    },
    {
      id: 3,
      badge: "Sawall #3 📞",
      text: "Kya salman ko MUhammad sy batein krna acha lgta h?",
      hint: "Hours of talking... 🌸",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    },
    {
      id: 4,
      badge: "Sawall #4 ✨",
      text: "Kya Salman ko Muhammad ka chehra psnd h?",
      hint: "Subha sham dekhne wala chehra! 🥰",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    },
    {
      id: 5,
      badge: "Sawall #5 🤝",
      text: "Kya salman ko muhammad ki batein manna psnd hn?",
      hint: "Hamesha baat man-na! 💖",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    },
    {
      id: 6,
      badge: "Sawall #6 ⚡ (Opposite Answer!)",
      text: "Kyaa salman ko muhammad pr ghussa ata h ?",
      hint: "⚠️ Note: Is sawal ka jawab opposite hai! (No click karna padega!) 😜",
      opt1: "Yes",
      opt2: "No",
      correctOption: 2, // 2 = No (He never gets angry!)
      forbiddenOption: 1 // 1 = Yes is forbidden!
    },
    {
      id: 7,
      badge: "Sawall #7 📜",
      text: "Kya salman muhammad ki saari baten manega?",
      hint: "Har ek baat pakka! 💗",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    },
    {
      id: 8,
      badge: "Sawall #8 🌟",
      text: "Kya salman ko srf muhammad acha lgta h?",
      hint: "Only Muhammad in the world! 💖",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    },
    {
      id: 9,
      badge: "Sawall #9 😇",
      text: "Kya salman ab muhammad pr ghussa kryga?",
      hint: "Ab aage se bilkul bhi nahi! ✨",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1, // User asked: "no pr click krun to click na ho balky yes pr click ho"
      forbiddenOption: 2
    },
    {
      id: 10,
      badge: "Sawall #10 👂",
      text: "Kya salman muhammad ki saari baton ko seriousl sunyngyy?",
      hint: "Aakhri sawal... Dhyan se sun'na! ❤️",
      opt1: "Yes",
      opt2: "No",
      correctOption: 1,
      forbiddenOption: 2
    }
  ];

  // --- 2. STATE VARIABLES ---
  let currentQIndex = 0;
  let score = 0;
  let dodgeCount = 0;

  // --- 3. DOM ELEMENTS ---
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('progressBar');
  const loaderText = document.getElementById('loaderText');

  const welcomeScreen = document.getElementById('welcomeScreen');
  const quizScreen = document.getElementById('quizScreen');
  const resultScreen = document.getElementById('resultScreen');

  const startQuizBtn = document.getElementById('startQuizBtn');
  const replayBtn = document.getElementById('replayBtn');
  const whatsappShareBtn = document.getElementById('whatsappShareBtn');
  const postScoreBtn = document.getElementById('postScoreBtn');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundIcon = document.getElementById('soundIcon');
  const shareBtn = document.getElementById('shareBtn');

  const currentQNum = document.getElementById('currentQNum');
  const totalQNum = document.getElementById('totalQNum');
  const quizProgressBar = document.getElementById('quizProgressBar');

  const questionBadge = document.getElementById('questionBadge');
  const questionText = document.getElementById('questionText');
  const questionHint = document.getElementById('questionHint');

  const opt1Btn = document.getElementById('opt1Btn');
  const opt2Btn = document.getElementById('opt2Btn');
  const opt1Text = document.getElementById('opt1Text');
  const opt2Text = document.getElementById('opt2Text');

  const trickToast = document.getElementById('trickToast');
  const trickToastText = document.getElementById('trickToastText');

  const finalScoreText = document.getElementById('finalScoreText');
  const certDate = document.getElementById('certDate');
  const playerNameInput = document.getElementById('playerNameInput');
  const playerNoteInput = document.getElementById('playerNoteInput');
  const feedList = document.getElementById('feedList');

  totalQNum.textContent = questions.length;

  // --- 4. LOADER ANIMATION ---
  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 25) + 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 500);
    }
    progressBar.style.width = `${progress}%`;
  }, 120);

  // Set today's date in certificate
  const today = new Date();
  certDate.textContent = `Date: ${today.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}`;

  // --- 5. CANVAS SPARKLES & HEARTS SYSTEM ---
  const canvas = document.getElementById('sparkleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 20;
      this.size = Math.random() * 14 + 6;
      this.speedY = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 1;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.isHeart = Math.random() > 0.4;
      this.color = `hsl(${Math.random() * 40 + 330}, 100%, 75%)`;
      this.rotation = Math.random() * 360;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.rotation += 1;
      if (this.y < -20) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);

      if (this.isHeart) {
        ctx.fillStyle = this.color;
        ctx.font = `${this.size}px sans-serif`;
        ctx.fillText('💖', -this.size / 2, this.size / 2);
      } else {
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < 35; i++) {
    particles.push(new Particle());
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  // --- 6. TRICK BUTTON DYNAMICS ---
  function resetOptionPositions() {
    opt1Btn.style.transform = 'none';
    opt2Btn.style.transform = 'none';
    opt1Btn.style.position = 'relative';
    opt2Btn.style.position = 'relative';
    opt1Btn.style.left = '0px';
    opt1Btn.style.top = '0px';
    opt2Btn.style.left = '0px';
    opt2Btn.style.top = '0px';
  }

  function dodgeForbiddenButton(btn) {
    if (window.loveAudio) window.loveAudio.playSqueak();
    dodgeCount++;

    // Calculate random smooth jump within bounds
    const randomX = (Math.random() - 0.5) * 180;
    const randomY = (Math.random() - 0.5) * 100;

    btn.style.transform = `translate(${randomX}px, ${randomY}px) scale(0.9)`;

    // Funny toast warning
    const toasts = [
      "No button nahi dabane denge! 😜",
      "Oops! Loving Muhammad is mandatory! 💖",
      "Nice try Salman! Sirf YES dabao! ✨",
      "No button bhaag gaya! Lol! 😂",
      "Love forced option selection! 💕"
    ];
    const text = toasts[Math.floor(Math.random() * toasts.length)];
    showTrickToast(text);
  }

  function showTrickToast(msg) {
    trickToastText.textContent = msg;
    trickToast.classList.remove('hidden-toast');
    setTimeout(() => {
      trickToast.classList.add('hidden-toast');
    }, 2200);
  }

  // --- 7. QUIZ LOGIC & NAVIGATION ---
  function showScreen(screen) {
    welcomeScreen.classList.remove('active-screen');
    welcomeScreen.classList.add('hidden-screen');
    quizScreen.classList.remove('active-screen');
    quizScreen.classList.add('hidden-screen');
    resultScreen.classList.remove('active-screen');
    resultScreen.classList.add('hidden-screen');

    screen.classList.remove('hidden-screen');
    screen.classList.add('active-screen');
  }

  function startQuiz() {
    currentQIndex = 0;
    score = 0;
    showScreen(quizScreen);
    renderQuestion();
  }

  function renderQuestion() {
    resetOptionPositions();
    const q = questions[currentQIndex];

    currentQNum.textContent = q.id;
    quizProgressBar.style.width = `${(q.id / questions.length) * 100}%`;

    questionBadge.textContent = q.badge;
    questionText.textContent = q.text;
    questionHint.textContent = q.hint;

    opt1Text.textContent = q.opt1;
    opt2Text.textContent = q.opt2;

    // Reset styles
    opt1Btn.className = "option-btn opt-yes";
    opt2Btn.className = "option-btn opt-no";
  }

  function selectOption(selectedOpt) {
    const q = questions[currentQIndex];

    // If user selected the forbidden option
    if (selectedOpt === q.forbiddenOption) {
      if (window.loveAudio) window.loveAudio.playSqueak();

      // Automatically convert click to correct option!
      const correctOptText = q.correctOption === 1 ? q.opt1 : q.opt2;
      showTrickToast(`Aapne No dabana chaha, par Love ne '${correctOptText}' select kar diya! 💖`);

      if (q.forbiddenOption === 1) {
        opt1Btn.classList.add('pulse-btn');
      } else {
        opt2Btn.classList.add('pulse-btn');
      }

      // Add to score anyway because Love prevails!
      score++;
    } else {
      if (window.loveAudio) window.loveAudio.playPop();
      score++;
    }

    // Trigger visual confetti burst for each right answer
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 }
      });
    }

    // Move to next question or show results
    currentQIndex++;
    setTimeout(() => {
      if (currentQIndex < questions.length) {
        renderQuestion();
      } else {
        showResults();
      }
    }, 450);
  }

  // Handle dodge mouseover & touchstart for forbidden buttons
  function setupDodgeListeners(btn, optionNumber) {
    btn.addEventListener('mouseenter', () => {
      const q = questions[currentQIndex];
      if (q.forbiddenOption === optionNumber) {
        dodgeForbiddenButton(btn);
      }
    });

    btn.addEventListener('click', (e) => {
      const q = questions[currentQIndex];
      if (q.forbiddenOption === optionNumber) {
        e.preventDefault();
        dodgeForbiddenButton(btn);
        // Force select the correct option after trick
        selectOption(optionNumber);
      } else {
        selectOption(optionNumber);
      }
    });
  }

  setupDodgeListeners(opt1Btn, 1);
  setupDodgeListeners(opt2Btn, 2);

  // --- 8. RESULTS SCREEN ---
  function showResults() {
    showScreen(resultScreen);
    finalScoreText.textContent = `10 out of 10`;

    if (window.loveAudio) window.loveAudio.playFanfare();

    // Massive Victory Confetti Explosion
    if (typeof confetti === 'function') {
      const duration = 3.5 * 1000;
      const animationEnd = Date.now() + duration;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        confetti({
          particleCount: 50,
          startVelocity: 30,
          spread: 360,
          origin: { x: Math.random(), y: Math.random() - 0.2 }
        });
      }, 350);
    }

    // Push completion to live DB automatically
    if (window.pushLiveScore) {
      window.pushLiveScore("Salman ❤️", "Muhammad ke saaray 10 sawalon me 100% Love score kiya! 🎉", "10/10");
    }
  }

  // --- 9. EVENT HANDLERS ---
  startQuizBtn.addEventListener('click', () => {
    if (window.loveAudio) window.loveAudio.playPop();
    startQuiz();
  });

  replayBtn.addEventListener('click', () => {
    if (window.loveAudio) window.loveAudio.playPop();
    startQuiz();
  });

  soundToggleBtn.addEventListener('click', () => {
    if (window.loveAudio) {
      const isEnabled = window.loveAudio.toggleBgMusic();
      soundIcon.className = isEnabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
    }
  });

  shareBtn.addEventListener('click', shareWebsite);
  whatsappShareBtn.addEventListener('click', shareWebsite);

  function shareWebsite() {
    const shareText = "Special Person website! Check out Salman & Muhammad's 10/10 Love Quiz game: " + window.location.href;
    if (navigator.share) {
      navigator.share({
        title: 'Special Person - Salman & Muhammad ❤️',
        text: shareText,
        url: window.location.href
      }).catch(() => {});
    } else {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
    }
  }

  postScoreBtn.addEventListener('click', () => {
    const name = playerNameInput.value.trim();
    const note = playerNoteInput.value.trim();
    if (!name) return;

    if (window.pushLiveScore) {
      window.pushLiveScore(name, note, "10/10");
      showTrickToast("Aapka name Live Leaderboard me add ho gaya! 💖");
    }
  });

  // --- 10. REALTIME LEADERBOARD FEED LISTENER ---
  if (window.listenLiveScores) {
    window.listenLiveScores((entries) => {
      feedList.innerHTML = '';
      entries.forEach(entry => {
        const item = document.createElement('div');
        item.className = 'feed-item';

        const timeStr = entry.timestamp ? new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now';

        item.innerHTML = `
          <div class="feed-avatar">💖</div>
          <div class="feed-details">
            <strong>${escapeHtml(entry.name)}</strong> score: <strong>${entry.score || '10/10'}</strong>
            <small>${timeStr} &bull; "${escapeHtml(entry.note || 'Love is in the air!')}"</small>
          </div>
          <div class="feed-score-badge">${entry.score || '10/10'}</div>
        `;
        feedList.appendChild(item);
      });
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

});
