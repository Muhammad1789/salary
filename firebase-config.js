/* ======================================================
   SPECIAL PERSON - FIREBASE & LIVE FEED SYNC
   Syncs live completions for Salman & Muhammad!
   ====================================================== */

// Public Firebase config for demo/live leaderboard
const firebaseConfig = {
  databaseURL: "https://special-person-love-default-rtdb.firebaseio.com"
};

let db = null;
let isFirebaseConnected = false;

try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    isFirebaseConnected = true;
    console.log("Firebase initialized for Special Person live feed!");
  }
} catch (err) {
  console.warn("Firebase fallback mode active:", err);
}

// Initial default seed feed entries for Salman & Muhammad
const defaultFeedEntries = [
  {
    id: "seed_1",
    name: "Salman ❤️",
    note: "Muhammad, aapki saari baten bohot pyari hain! 10/10 💖",
    score: "10/10",
    timestamp: Date.now() - 1000 * 60 * 5 // 5 mins ago
  },
  {
    id: "seed_2",
    name: "Muhammad ✨",
    note: "Salman mera special person hai hamesha ke liye! 🥰",
    score: "10/10",
    timestamp: Date.now() - 1000 * 60 * 30 // 30 mins ago
  },
  {
    id: "seed_3",
    name: "Special Lover 🌸",
    note: "Wah! Yeh website kitni pyari bani hai! 100% Love!",
    score: "10/10",
    timestamp: Date.now() - 1000 * 60 * 120 // 2 hours ago
  }
];

// Helper to save new score
function pushLiveScore(name, note, score = "10/10") {
  const newEntry = {
    name: name || "Salman ❤️",
    note: note || "Muhammad, I Love You! 💖",
    score: score,
    timestamp: Date.now()
  };

  // Push to Firebase if online
  if (isFirebaseConnected && db) {
    try {
      db.ref('love_scores').push(newEntry);
    } catch (e) {
      console.warn("Firebase push error:", e);
    }
  }

  // Save to LocalStorage fallback
  try {
    let localData = JSON.parse(localStorage.getItem('special_person_scores') || '[]');
    localData.unshift(newEntry);
    if (localData.length > 20) localData = localData.slice(0, 20);
    localStorage.getItem('special_person_scores', JSON.stringify(localData));
    localStorage.setItem('special_person_scores', JSON.stringify(localData));
  } catch (e) {
    console.warn("LocalStorage save error:", e);
  }

  return newEntry;
}

// Helper to listen for live feed updates
function listenLiveScores(callback) {
  // If Firebase connected, listen in realtime
  if (isFirebaseConnected && db) {
    try {
      db.ref('love_scores').limitToLast(15).on('value', (snapshot) => {
        const val = snapshot.val();
        if (val) {
          const list = Object.values(val).sort((a, b) => b.timestamp - a.timestamp);
          callback(list);
          return;
        }
      });
    } catch (e) {
      console.warn("Firebase listen error:", e);
    }
  }

  // Fallback to local storage + default seed
  try {
    let localData = JSON.parse(localStorage.getItem('special_person_scores') || '[]');
    const combined = [...localData, ...defaultFeedEntries].sort((a, b) => b.timestamp - a.timestamp);
    callback(combined);
  } catch (e) {
    callback(defaultFeedEntries);
  }
}
