const lessonTest = document.querySelector("[data-lesson-deck]");

if (lessonTest) {
  const quizData = [
  {
    "question": "Τι σημαίνουν τα αρχικά OBD;",
    "options": [
      "Σύστημα αυτοδιάγνωσης οχήματος",
      "Μηχανικό σύστημα πέδησης",
      "Μονάδα μόνο για ηχεία",
      "Τύπος ελαστικού"
    ],
    "correct": 0,
    "feedback": "OBD = On-Board Diagnostics, αυτοδιάγνωση εντός οχήματος."
  },
  {
    "question": "Σε τι χρησιμεύει κυρίως το OBD;",
    "options": [
      "Στην παρακολούθηση και διάγνωση ορισμένων δυσλειτουργιών",
      "Στη μηχανική αύξηση κυβισμού",
      "Στην επιλογή χρώματος αμαξώματος",
      "Μόνο στην πλοήγηση GPS"
    ],
    "correct": 0,
    "feedback": "Οι ηλεκτρονικές μονάδες μπορούν να εντοπίζουν και να καταγράφουν δυσλειτουργίες."
  },
  {
    "question": "Τι είναι το OBD-II;",
    "options": [
      "Τυποποιημένο σύστημα διάγνωσης δεύτερης γενιάς",
      "Πρωτόκολλο αναπαραγωγής μουσικής",
      "Είδος αισθητήρα ABS",
      "Τύπος κυλίνδρου κινητήρα"
    ],
    "correct": 0,
    "feedback": "Το OBD-II τυποποιεί βασικές διαγνωστικές δυνατότητες."
  },
  {
    "question": "Τι είναι το EOBD;",
    "options": [
      "Η ευρωπαϊκή εφαρμογή του τυποποιημένου διαγνωστικού ελέγχου εκπομπών",
      "Ένα διαφορετικό είδος κινητήρα",
      "Μόνο ειδική εφαρμογή κινητού",
      "Σύστημα ηλεκτροκίνητου παραθύρου"
    ],
    "correct": 0,
    "feedback": "Το EOBD βασίζεται στην ίδια οικογένεια τεχνικών προδιαγραφών για εκπομπές."
  },
  {
    "question": "Ανάβει λυχνία ελέγχου κινητήρα. Τι σημαίνει αυτό;",
    "options": [
      "Υπάρχει ένδειξη που χρειάζεται διερεύνηση",
      "Χάλασε σίγουρα ο καταλύτης",
      "Χάλασε σίγουρα η ECU",
      "Απαιτείται πάντα νέο κιβώτιο"
    ],
    "correct": 0,
    "feedback": "Μια λυχνία δεν αποδεικνύει από μόνη της τη συγκεκριμένη αιτία."
  },
  {
    "question": "Πού μπορεί να φυλάσσονται οι κωδικοί δυσλειτουργίας;",
    "options": [
      "Στη μνήμη σχετικής ηλεκτρονικής μονάδας ECU",
      "Μόνο στο κάθισμα οδηγού",
      "Στο υγρό φρένων",
      "Μόνο στον διακόπτη φώτων"
    ],
    "correct": 0,
    "feedback": "Οι ECU αποθηκεύουν διαγνωστικές πληροφορίες."
  },
  {
    "question": "Πόσες θέσεις έχει ο τυπικός σύνδεσμος OBD-II;",
    "options": [
      "16",
      "8",
      "12",
      "32"
    ],
    "correct": 0,
    "feedback": "Ο τυποποιημένος σύνδεσμος SAE J1962 έχει 16 θέσεις ακίδων."
  },
  {
    "question": "Ποια είναι η βασική χρήση της διαγνωστικής υποδοχής;",
    "options": [
      "Σύνδεση κατάλληλου διαγνωστικού εργαλείου",
      "Φόρτιση ελαστικών",
      "Καλωδίωση ηχείων",
      "Αντικατάσταση μπεκ"
    ],
    "correct": 0,
    "feedback": "Η υποδοχή αποτελεί σημείο σύνδεσης του αναγνώστη."
  },
  {
    "question": "Ποια θέση της OBD-II χρησιμοποιείται τυπικά για τροφοδοσία;",
    "options": [
      "Η 16",
      "Η 6",
      "Η 14",
      "Η 7"
    ],
    "correct": 0,
    "feedback": "Η θέση 16 παρέχει την τυπική τροφοδοσία."
  },
  {
    "question": "Ποιες θέσεις είναι τυπικά γειώσεις στη διαγνωστική υποδοχή;",
    "options": [
      "4 και 5",
      "6 και 14",
      "2 και 10",
      "7 και 15"
    ],
    "correct": 0,
    "feedback": "Οι θέσεις 4 και 5 συνδέονται με γείωση."
  },
  {
    "question": "Ποιες είναι οι συνήθεις θέσεις CAN High και CAN Low στο OBD μέσω CAN;",
    "options": [
      "6 και 14",
      "4 και 5",
      "16 και 7",
      "1 και 8"
    ],
    "correct": 0,
    "feedback": "Η θέση 6 είναι CAN High και η 14 CAN Low."
  },
  {
    "question": "Αν ανάβει το εργαλείο αλλά δεν διαβάζει ECU, ποιο είναι σωστό;",
    "options": [
      "Ελέγχουμε και την επικοινωνία, όχι μόνο την τροφοδοσία",
      "Σημαίνει οπωσδήποτε χαλασμένη ECU",
      "Σημαίνει ότι οι ακίδες είναι όλες ίδιες",
      "Αρκεί να αλλάξουμε την οθόνη"
    ],
    "correct": 0,
    "feedback": "Τροφοδοσία και επικοινωνία είναι διαφορετικές λειτουργίες."
  },
  {
    "question": "Τι σημαίνουν τα αρχικά DTC;",
    "options": [
      "Διαγνωστικός κωδικός δυσλειτουργίας",
      "Διάμετρος τροχού οχήματος",
      "Δίκτυο μόνο για ήχο",
      "Μέτρο δύναμης πέδησης"
    ],
    "correct": 0,
    "feedback": "DTC = Diagnostic Trouble Code."
  },
  {
    "question": "Πώς μοιάζει ένας συνηθισμένος κωδικός DTC;",
    "options": [
      "Ένα γράμμα και τέσσερα ψηφία",
      "Μόνο έξι γράμματα",
      "Μόνο δύο αριθμοί",
      "Μόνο μία λέξη"
    ],
    "correct": 0,
    "feedback": "Παράδειγμα: P0301."
  },
  {
    "question": "Τι σημαίνει το αρχικό γράμμα P;",
    "options": [
      "Κινητήρας και σύστημα μετάδοσης (powertrain)",
      "Σύστημα αμαξώματος",
      "Σύστημα πλαισίου",
      "Επικοινωνία δικτύου"
    ],
    "correct": 0,
    "feedback": "Η οικογένεια P αφορά το σύστημα κίνησης."
  },
  {
    "question": "Τι σημαίνει το αρχικό γράμμα B;",
    "options": [
      "Αμάξωμα και συναφείς λειτουργίες",
      "Πάντα το CAN",
      "Σύστημα πλαισίου",
      "Μόνο εκπομπές ρύπων"
    ],
    "correct": 0,
    "feedback": "Η οικογένεια B αφορά το αμάξωμα."
  },
  {
    "question": "Τι σημαίνει το αρχικό γράμμα C;",
    "options": [
      "Πλαίσιο οχήματος",
      "Μόνο κινητήρας",
      "Πάντα η οθόνη πολυμέσων",
      "Μόνο ήχος"
    ],
    "correct": 0,
    "feedback": "Η οικογένεια C αφορά το πλαίσιο."
  },
  {
    "question": "Τι σημαίνει το αρχικό γράμμα U;",
    "options": [
      "Επικοινωνία δικτύου",
      "Σύστημα ψύξης αποκλειστικά",
      "Πίεση ελαστικών αποκλειστικά",
      "Αερόσακος αποκλειστικά"
    ],
    "correct": 0,
    "feedback": "Η οικογένεια U αφορά συνήθως επικοινωνίες μεταξύ μονάδων."
  },
  {
    "question": "Ποια είναι η σωστή ερμηνεία για P0301;",
    "options": [
      "Ανίχνευση αστοχίας καύσης στον κύλινδρο 1",
      "Αποδεδειγμένη βλάβη καθρέφτη",
      "Υποχρεωτική αλλαγή καταλύτη",
      "Πρόβλημα χρωματισμού αμαξώματος"
    ],
    "correct": 0,
    "feedback": "Ο P0301 δείχνει αστοχία καύσης στον κύλινδρο 1, όχι μοναδική αιτία."
  },
  {
    "question": "Πότε χρειαζόμαστε στοιχεία κατασκευαστή για έναν DTC;",
    "options": [
      "Όταν ο κωδικός είναι ειδικός ή η ερμηνεία απαιτεί μοντέλο",
      "Ποτέ, όλα είναι ίδια",
      "Μόνο αν χαλάσει το ραδιόφωνο",
      "Μόνο σε οχήματα χωρίς ECU"
    ],
    "correct": 0,
    "feedback": "Η ακριβής σημασία μπορεί να διαφέρει για κωδικούς κατασκευαστή."
  },
  {
    "question": "Τι δείχνει ο P0420;",
    "options": [
      "Χαμηλή απόδοση συστήματος καταλύτη σύμφωνα με τον έλεγχο",
      "Ότι ο καταλύτης είναι οπωσδήποτε κατεστραμμένος",
      "Χαλασμένο ABS",
      "Απώλεια GPS"
    ],
    "correct": 0,
    "feedback": "Το P0420 δεν αποδεικνύει μόνος του μία αιτία."
  },
  {
    "question": "Τι δηλώνει ο U0100;",
    "options": [
      "Απώλεια επικοινωνίας με ECU κινητήρα/μετάδοσης",
      "Χαμηλή πίεση ελαστικών",
      "Βέβαιη καταστροφή ECU",
      "Καμένη λυχνία φρένων"
    ],
    "correct": 0,
    "feedback": "Η απώλεια επικοινωνίας μπορεί να οφείλεται σε πολλά αίτια."
  },
  {
    "question": "Τι σχετίζεται με τον P0562;",
    "options": [
      "Χαμηλή τάση ηλεκτρικού συστήματος",
      "Αυξημένη ισχύ του κινητήρα",
      "Φθορά υαλοκαθαριστήρα",
      "Μόνο ρύθμιση ραδιοφώνου"
    ],
    "correct": 0,
    "feedback": "Ο κωδικός μάς οδηγεί σε ηλεκτρικούς ελέγχους."
  },
  {
    "question": "Τι σημαίνει ότι ένας DTC είναι pending (εκκρεμής);",
    "options": [
      "Η δυσλειτουργία μπορεί να μην έχει ακόμη επιβεβαιωθεί πλήρως",
      "Οπωσδήποτε έχει επισκευαστεί",
      "Δεν υπάρχει καμία ECU",
      "Πάντα πρέπει να αλλάξει η μπαταρία"
    ],
    "correct": 0,
    "feedback": "Ο pending κωδικός διαφέρει από έναν επιβεβαιωμένο."
  },
  {
    "question": "Ποιο από τα παρακάτω είναι σύμπτωμα;",
    "options": [
      "Ο κινητήρας τρέμει στο ρελαντί",
      "Ο κωδικός P0301",
      "Η μέτρηση με πολύμετρο",
      "Ο αριθμός της ECU"
    ],
    "correct": 0,
    "feedback": "Το σύμπτωμα είναι κάτι που παρατηρείται."
  },
  {
    "question": "Ποιο από τα παρακάτω είναι κωδικός και όχι επιβεβαιωμένη αιτία;",
    "options": [
      "P0301",
      "Επιβεβαιωμένο κομμένο καλώδιο",
      "Μετρημένη διακοπή γείωσης",
      "Αποδεδειγμένα χαλασμένο μπεκ"
    ],
    "correct": 0,
    "feedback": "Ο DTC είναι ένδειξη ελέγχου."
  },
  {
    "question": "Μπορεί ένας κωδικός P0301 να έχει περισσότερες από μία αιτίες;",
    "options": [
      "Ναι, χρειάζονται κατάλληλες δοκιμές",
      "Όχι, φταίει πάντα το μπουζί",
      "Όχι, φταίει πάντα η ECU",
      "Όχι, φταίει πάντα το λάδι"
    ],
    "correct": 0,
    "feedback": "Μπορεί να υπάρχουν προβλήματα ανάφλεξης, καυσίμου ή μηχανικής λειτουργίας."
  },
  {
    "question": "Ποια ενέργεια είναι σωστή πριν από διαγραφή DTC;",
    "options": [
      "Καταγραφή διαθέσιμων κωδικών και στοιχείων",
      "Διαγραφή πριν τους διαβάσουμε",
      "Παράκαμψη των οδηγιών",
      "Αντικατάσταση όλων των ECU"
    ],
    "correct": 0,
    "feedback": "Δεν χάνουμε πολύτιμες διαγνωστικές πληροφορίες."
  },
  {
    "question": "Το διαγνωστικό δεν επικοινωνεί. Τι ελέγχουμε πρώτα;",
    "options": [
      "Τροφοδοσία, γείωση, συμβατότητα και συνδέσεις",
      "Αλλάζουμε ECU χωρίς μέτρηση",
      "Αλλάζουμε αμέσως το κιβώτιο",
      "Αγνοούμε το πρόβλημα"
    ],
    "correct": 0,
    "feedback": "Η απουσία επικοινωνίας δεν αποδεικνύει βλάβη ECU."
  },
  {
    "question": "Τι ολοκληρώνει μια σωστή επισκευή;",
    "options": [
      "Επαλήθευση με λειτουργικό και διαγνωστικό έλεγχο",
      "Μόνο διαγραφή κάθε κωδικού",
      "Μόνο αλλαγή αναγνώστη",
      "Μόνο δοκιμή ηχείων"
    ],
    "correct": 0,
    "feedback": "Μετά την επισκευή επιβεβαιώνουμε ότι λύθηκε το πρόβλημα."
  }
];

  const moduleData = [
  {
    "title": "Τι είναι το OBD;",
    "meta": "OBD · OBD-II · EOBD · ECU",
    "start": 0,
    "end": 6
  },
  {
    "title": "Συνδέουμε το διαγνωστικό",
    "meta": "Υποδοχή · ακίδες · επικοινωνία",
    "start": 6,
    "end": 12
  },
  {
    "title": "Δομή και κατηγορίες DTC",
    "meta": "DTC · P · B · C · U",
    "start": 12,
    "end": 18
  },
  {
    "title": "Παραδείγματα πραγματικών κωδικών",
    "meta": "P0301 · P0420 · U0100 · P0562",
    "start": 18,
    "end": 24
  },
  {
    "title": "Από τον κωδικό στη διάγνωση",
    "meta": "σύμπτωμα · αιτία · επιβεβαίωση",
    "start": 24,
    "end": 30
  }
];

  const letters = ["Α", "Β", "Γ", "Δ"];
  const slidesView = lessonTest.querySelector("[data-lesson-slides-view]");
  const quizView = lessonTest.querySelector("[data-lesson-quiz-view]");
  const quizToggle = lessonTest.querySelector("[data-lesson-test-toggle]");
  const quizToggleLabel = lessonTest.querySelector("[data-lesson-test-toggle-label]");
  const slideCounter = lessonTest.querySelector(".intro-slide-counter");
  const title = lessonTest.querySelector("[data-slide-title]");
  const currentSlide = lessonTest.querySelector("[data-slide-current]");
  const quiz = lessonTest.querySelector("[data-lesson-quiz]");
  const questionsContainer = lessonTest.querySelector("[data-lesson-quiz-questions]");

  const showQuiz = (open, updateHash = true) => {
    slidesView.hidden = open;
    quizView.hidden = !open;
    lessonTest.classList.toggle("is-quiz-mode", open);
    quizToggle.setAttribute("aria-expanded", String(open));
    quizToggleLabel.textContent = open ? "Επιστροφή στις διαφάνειες" : "Τεστ 30 ερωτήσεων";
    slideCounter.hidden = open;
    title.textContent = open
      ? "Τεστ Μαθήματος 10"
      : "Διαχείριση και ασφάλεια δεδομένων · Διαφάνεια " + currentSlide.textContent;
    if (updateHash) {
      history.replaceState(null, "", open ? "#test" : "#slide-" + currentSlide.textContent);
    }
  };

  moduleData.forEach((module, moduleIndex) => {
    const section = document.createElement("section");
    section.className = "intro-quiz-module";
    section.setAttribute("aria-labelledby", "lesson-module-" + (moduleIndex + 1));

    const heading = document.createElement("header");
    heading.className = "intro-quiz-module-heading";
    const moduleNumber = document.createElement("span");
    moduleNumber.textContent = String(moduleIndex + 1);
    const headingText = document.createElement("div");
    const headingTitle = document.createElement("h3");
    headingTitle.id = "lesson-module-" + (moduleIndex + 1);
    headingTitle.textContent = module.title;
    const headingMeta = document.createElement("p");
    headingMeta.textContent = module.meta;
    headingText.append(headingTitle, headingMeta);
    heading.append(moduleNumber, headingText);
    section.append(heading);

    quizData.slice(module.start, module.end).forEach((item, localIndex) => {
      const index = module.start + localIndex;
      const fieldset = document.createElement("fieldset");
      fieldset.className = "intro-quiz-question";
      fieldset.dataset.lessonQuestion = "";
      // Ανακατεύουμε μόνο τις επιλογές, κρατώντας την αντιστοίχιση της σωστής απάντησης.
      const shuffledOptions = item.options.map((option, originalIndex) => ({ option, originalIndex }));
      for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
      }
      fieldset.dataset.correct = String(shuffledOptions.findIndex((entry) => entry.originalIndex === item.correct));

      const legend = document.createElement("legend");
      const number = document.createElement("span");
      number.textContent = String(index + 1);
      const questionText = document.createElement("strong");
      questionText.textContent = item.question;
      legend.append(number, questionText);
      fieldset.append(legend);

      shuffledOptions.forEach(({ option }, optionIndex) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "lesson-q" + (index + 1);
        input.value = String(optionIndex);
        const letter = document.createElement("b");
        letter.textContent = letters[optionIndex];
        const optionText = document.createElement("span");
        optionText.textContent = option;
        label.append(input, letter, optionText);
        fieldset.append(label);
      });

      const feedback = document.createElement("p");
      feedback.className = "intro-question-feedback";
      feedback.dataset.lessonFeedback = "";
      feedback.textContent = item.feedback;
      feedback.hidden = true;
      fieldset.append(feedback);
      section.append(fieldset);
    });

    questionsContainer.append(section);
  });

  lessonTest.querySelector("[data-lesson-quiz-loading]")?.remove();
  const questions = [...lessonTest.querySelectorAll("[data-lesson-question]")];
  const modules = [...lessonTest.querySelectorAll(".intro-quiz-module")];
  const mobileQuery = window.matchMedia("(max-width: 700px)");
  const previousQuestion = lessonTest.querySelector("[data-lesson-question-prev]");
  const nextQuestion = lessonTest.querySelector("[data-lesson-question-next]");
  const questionPosition = lessonTest.querySelector("[data-lesson-question-position]");
  const quizScroll = lessonTest.querySelector("[data-lesson-quiz-scroll]");
  const warning = lessonTest.querySelector("[data-lesson-quiz-warning]");
  const result = lessonTest.querySelector("[data-lesson-quiz-result]");
  const scoreTarget = lessonTest.querySelector("[data-lesson-score]");
  const gradeTarget = lessonTest.querySelector("[data-lesson-grade]");
  const percentageTarget = lessonTest.querySelector("[data-lesson-percentage]");
  const statusTarget = lessonTest.querySelector("[data-lesson-result-status]");
  const resultMessage = lessonTest.querySelector("[data-lesson-result-message]");
  const progressCurrent = lessonTest.querySelector("[data-lesson-progress-current]");
  const progressBar = lessonTest.querySelector("[data-lesson-progress-bar]");
  const resetButton = lessonTest.querySelector("[data-lesson-quiz-reset]");
  const submitButton = quiz.querySelector('button[type="submit"]');
  let mobileQuestionIndex = 0;

  const showMobileQuestion = (index, focus = false) => {
    mobileQuestionIndex = Math.max(0, Math.min(index, questions.length - 1));
    const mobile = mobileQuery.matches;
    const activeQuestion = questions[mobileQuestionIndex];
    quiz.classList.toggle("is-mobile-paged", mobile);
    quiz.classList.toggle("is-mobile-last", mobile && mobileQuestionIndex === questions.length - 1);
    modules.forEach((module) => {
      const active = module.contains(activeQuestion);
      module.classList.toggle("is-mobile-active", mobile && active);
      module.hidden = mobile && !active;
    });
    questions.forEach((question, questionIndex) => {
      const active = !mobile || questionIndex === mobileQuestionIndex;
      question.classList.toggle("is-mobile-active", mobile && active);
      question.hidden = !active;
    });
    questionPosition.textContent = String(mobileQuestionIndex + 1);
    previousQuestion.disabled = mobileQuestionIndex === 0;
    nextQuestion.disabled = mobileQuestionIndex === questions.length - 1;
    if (mobile) {
      quizScroll.scrollTop = 0;
      if (focus) activeQuestion.querySelector("input")?.focus({ preventScroll: true });
    }
  };

  const updateProgress = () => {
    const answered = questions.filter((question) => question.querySelector("input:checked")).length;
    progressCurrent.textContent = String(answered);
    progressBar.style.width = Math.round((answered / questions.length) * 100) + "%";
  };

  previousQuestion.addEventListener("click", () => showMobileQuestion(mobileQuestionIndex - 1, true));
  nextQuestion.addEventListener("click", () => showMobileQuestion(mobileQuestionIndex + 1, true));
  quizToggle.addEventListener("click", () => showQuiz(quizView.hidden));
  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", () => showMobileQuestion(mobileQuestionIndex));
  } else {
    mobileQuery.addListener(() => showMobileQuestion(mobileQuestionIndex));
  }

  quiz.addEventListener("change", (event) => {
    event.target.closest("[data-lesson-question]")?.classList.remove("needs-answer");
    warning.hidden = true;
    updateProgress();
  });

  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const unanswered = questions.find((question) => !question.querySelector("input:checked"));
    if (unanswered) {
      warning.hidden = false;
      unanswered.classList.add("needs-answer");
      if (mobileQuery.matches) {
        showMobileQuestion(questions.indexOf(unanswered), true);
      } else {
        unanswered.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    let score = 0;
    warning.hidden = true;
    questions.forEach((question) => {
      const selected = question.querySelector("input:checked");
      const correct = question.dataset.correct;
      const isCorrect = selected?.value === correct;
      const correctInput = question.querySelector('input[value="' + correct + '"]');
      question.classList.toggle("is-correct", isCorrect);
      question.classList.toggle("is-incorrect", !isCorrect);
      selected?.closest("label")?.classList.add("selected-answer");
      correctInput?.closest("label")?.classList.add("correct-answer");
      question.querySelector("[data-lesson-feedback]").hidden = false;
      question.querySelectorAll("input").forEach((input) => {
        input.disabled = true;
      });
      if (isCorrect) score += 1;
    });

    const percentage = Math.round((score / questions.length) * 100);
    const grade = ((score / questions.length) * 20).toFixed(1).replace(".0", "");
    scoreTarget.textContent = score + "/" + questions.length;
    gradeTarget.textContent = grade + "/20";
    percentageTarget.textContent = percentage + "%";
    result.classList.toggle("is-pass", score >= 24);
    result.classList.toggle("is-review", score < 24);

    if (score >= 27) {
      statusTarget.textContent = "Εξαιρετική επίδοση";
      resultMessage.textContent = "Κατανοείς τη δομή, τον χρονισμό, την τοπολογία και τις εφαρμογές των MOST, FlexRay και Automotive Ethernet.";
    } else if (score >= 24) {
      statusTarget.textContent = "Επιτυχής ολοκλήρωση";
      resultMessage.textContent = "Πέρασες το τεστ. Δες τις εξηγήσεις στις λανθασμένες απαντήσεις πριν προχωρήσεις.";
    } else if (score >= 18) {
      statusTarget.textContent = "Χρειάζεται στοχευμένη επανάληψη";
      resultMessage.textContent = "Επανέλαβε MOST, τον κύκλο FlexRay και τα βασικά πρότυπα Automotive Ethernet.";
    } else {
      statusTarget.textContent = "Χρειάζεται επανάληψη του μαθήματος";
      resultMessage.textContent = "Δες ξανά τις διαφάνειες για MOST, FlexRay και Automotive Ethernet.";
    }

    result.hidden = false;
    resetButton.hidden = false;
    submitButton.disabled = true;
  });

  resetButton.addEventListener("click", () => {
    window.location.reload();
  });

  showMobileQuestion(0);
  updateProgress();
  showQuiz(window.location.hash === "#test", false);
}
