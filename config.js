// ====================================================================
// HSC Business Studies Quiz — Configuration
// Edit this file, save, and refresh the page. See SETUP.md for help.
// ====================================================================

// 0. SIGN-IN DOMAIN — no longer used. Students sign in with a name + 4-digit
//    PIN (see store.js pinHash), not Google, so there is no account domain to
//    restrict. Left here, commented out, in case Google sign-in ever returns.
// const ALLOWED_DOMAIN = "scas.nsw.edu.au";

// 1. YOUR CLASS LIST — one name per line, inside the quotes.
//    Students pick their name and set their own 4-digit PIN on first login.
const CLASS_LIST = [
  "Demo Student",
  // "Oscar",
  // "Add your students here...",
];

// 1b. CLASSES — the teacher assigns each student to one of these in the
//     dashboard (Class list tab). Order here sets the order shown on screen.
const CLASSES = ["SWA", "DJK"];

// 2. FIREBASE — paste your config here (see SETUP.md, ~10 minutes).
//    Leave apiKey empty ("") to run in device-only practice mode.
  // TODO 2027: create a NEW Firebase project (e.g. "bst-quiz-2027") and paste its
  // web-app config here. Leave apiKey "" to run in device-only practice mode.
  // Must be IDENTICAL in quiz-game/config.js and quiz-teacher/config.js.
const firebaseConfig = {
  apiKey: "AIzaSyA53gbhmGeS5jw2do7P1Wl_IPwGnUxHBUM",
  authDomain: "bst-quiz-2027.firebaseapp.com",
  projectId: "bst-quiz-2027",
  storageBucket: "bst-quiz-2027.firebasestorage.app",
  messagingSenderId: "1023708789108",
  appId: "1:1023708789108:web:c3b47521c3a2e1b49ed421"
};

// 3. Options
const QUIZ_OPTIONS = {
  secondsPerQuestion: 90,   // timer pace when the timer is switched on
  xpPerCorrect: 10,         // base XP per correct answer
  xpPerMark: 10,            // base XP per mark; short answers earn 3x this (30 per mark)
};

// 4. SHORT ANSWER MARKING
//    Students type their Section II answers and hand them in; you mark them from
//    the Teacher Dashboard. The AI marking assistant (optional) lives in the
//    dashboard's config.js so your API key is never served to students.
