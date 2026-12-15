const lessonTest = document.querySelector("[data-lesson-deck]");

if (lessonTest) {
  const quizData = [
  {
    "question": "Τι σημαίνει «δεδομένα οχήματος»;",
    "options": [
      "Πληροφορίες που παράγουν αισθητήρες, ECU και διαγνωστικά συστήματα",
      "Στοιχεία που ανταλλάσσονται αποκλειστικά μέσω της διαγνωστικής θύρας OBD",
      "Πληροφορίες που αποθηκεύονται αποκλειστικά όταν εμφανίζεται κωδικός βλάβης",
      "Μόνο οι σταθερές παράμετροι που έχει ορίσει ο κατασκευαστής στην ECU"
    ],
    "correct": 0,
    "feedback": "Δεδομένα είναι μετρήσεις, εντολές και συμβάντα."
  },
  {
    "question": "Ποιο είναι ένα παράδειγμα δεδομένου αισθητήρα;",
    "options": [
      "Η θερμοκρασία ψυκτικού 88 °C",
      "Η ζητούμενη ταχύτητα λειτουργίας ανεμιστήρα στο 80%",
      "Ο αποθηκευμένος κωδικός βλάβης P0115",
      "Το όριο ενεργοποίησης ανεμιστήρα που έχει οριστεί στους 100 °C"
    ],
    "correct": 0,
    "feedback": "Ο αισθητήρας μετρά ένα φυσικό μέγεθος."
  },
  {
    "question": "Ποιο είναι παράδειγμα δεδομένου ελέγχου;",
    "options": [
      "Η εντολή της ECU να λειτουργήσει ο ανεμιστήρας",
      "Η μετρούμενη θερμοκρασία ψυκτικού στους 90 °C",
      "Ο αποθηκευμένος κωδικός P0480 για το κύκλωμα ανεμιστήρα",
      "Η χρονική στιγμή κατά την οποία καταγράφηκε μια μέτρηση"
    ],
    "correct": 0,
    "feedback": "Τα δεδομένα ελέγχου περιλαμβάνουν εντολές και καταστάσεις λειτουργίας."
  },
  {
    "question": "Ποιο είναι παράδειγμα δεδομένου διάγνωσης;",
    "options": [
      "Ένας αποθηκευμένος κωδικός βλάβης DTC",
      "Η στιγμιαία τάση εξόδου αισθητήρα στους 0,9 V",
      "Η εντολή της ECU για αύξηση στροφών ρελαντί",
      "Η προκαθορισμένη σχέση μετάδοσης του κιβωτίου ταχυτήτων"
    ],
    "correct": 0,
    "feedback": "Ο DTC είναι διαγνωστικό στοιχείο, όχι απαραιτήτως η αιτία."
  },
  {
    "question": "Ποιος είναι ο σωστός βασικός κύκλος χρήσης δεδομένων;",
    "options": [
      "Συλλογή → επεξεργασία → ενέργεια",
      "Συλλογή → αποστολή εντολής → αξιολόγηση της μέτρησης",
      "Επεξεργασία → ενέργεια → λήψη των δεδομένων",
      "Συλλογή → αποθήκευση → διαγραφή χωρίς αξιολόγηση"
    ],
    "correct": 0,
    "feedback": "Η ECU λαμβάνει μέτρηση, την αξιολογεί και μπορεί να στείλει εντολή."
  },
  {
    "question": "Πώς μπορούν να φτάνουν μετρήσεις από μία ECU σε άλλη;",
    "options": [
      "Μέσω δικτύου επικοινωνίας, όπως το CAN",
      "Αποκλειστικά μέσω της διαγνωστικής θύρας OBD",
      "Μέσω ξεχωριστής αναλογικής γραμμής για κάθε πληροφορία μεταξύ ECU",
      "Μέσω της τροφοδοσίας 12 V χωρίς πρωτόκολλο επικοινωνίας"
    ],
    "correct": 0,
    "feedback": "Οι ECU ανταλλάσσουν δεδομένα από τα προβλεπόμενα δίκτυα του οχήματος."
  },
  {
    "question": "Τι είναι ένα αρχείο καταγραφής (log);",
    "options": [
      "Σειρά αποθηκευμένων τιμών ή συμβάντων, συχνά με ώρα",
      "Μια στιγμιαία ένδειξη αισθητήρα χωρίς ιστορικό μετρήσεων",
      "Ένας πίνακας εργοστασιακών ορίων λειτουργίας, χωρίς μετρήσεις",
      "Μια λίστα των διαθέσιμων ECU που βρίσκει το διαγνωστικό εργαλείο"
    ],
    "correct": 0,
    "feedback": "Το log διατηρεί τη σειρά στην οποία παρατηρήθηκαν τα δεδομένα."
  },
  {
    "question": "Γιατί είναι χρήσιμη η ώρα σε ένα log;",
    "options": [
      "Για να ξέρουμε πότε συνέβη κάθε αλλαγή",
      "Για να γνωρίζουμε την ECU προέλευσης χωρίς αναγνωριστικό μηνύματος",
      "Για να κρίνουμε αυτόματα αν κάθε τιμή είναι φυσιολογική",
      "Για να υπολογίζουμε την ακρίβεια του αισθητήρα μόνο από το ρολόι"
    ],
    "correct": 0,
    "feedback": "Η χρονική σήμανση επιτρέπει συσχέτιση συμβάντων."
  },
  {
    "question": "Αποθηκεύει μια ECU υποχρεωτικά κάθε μέτρηση για πάντα;",
    "options": [
      "Όχι, εξαρτάται από τη λειτουργία και τη σχεδίασή της",
      "Ναι, κάθε ECU διαθέτει απεριόριστη μόνιμη μνήμη ιστορικού",
      "Όχι, καμία ECU δεν μπορεί να αποθηκεύσει προηγούμενες μετρήσεις",
      "Ναι, αρκεί να έχει καταγραφεί έστω ένας κωδικός DTC"
    ],
    "correct": 0,
    "feedback": "Οι δυνατότητες αποθήκευσης εξαρτώνται από το σύστημα."
  },
  {
    "question": "Γιατί συγκρίνουμε πολλές τιμές μαζί;",
    "options": [
      "Επειδή οι μετρήσεις επηρεάζονται από τις συνθήκες και άλλα συστήματα",
      "Επειδή η μεγαλύτερη μετρημένη τιμή δείχνει πάντα την αιτία",
      "Επειδή κάθε αισθητήρας λειτουργεί ανεξάρτητα από τις συνθήκες",
      "Επειδή ο κωδικός DTC περιγράφει ολόκληρη τη χρονική εξέλιξη"
    ],
    "correct": 0,
    "feedback": "Η συσχέτιση μπορεί να αποκαλύψει το πλαίσιο του συμπτώματος."
  },
  {
    "question": "Ποια μέτρηση μπορεί να είναι φυσιολογική σε κρύο κινητήρα;",
    "options": [
      "Θερμοκρασία ψυκτικού κοντά στη θερμοκρασία περιβάλλοντος",
      "Θερμοκρασία ψυκτικού σταθερά κοντά στους 90 °C, πριν από εκκίνηση",
      "Θερμοκρασία ψυκτικού κατά 40 °C υψηλότερη από το περιβάλλον μετά από ολονύκτια στάθμευση",
      "Θερμοκρασία ψυκτικού σταθερά στους 20 °C, ανεξάρτητα από τις εξωτερικές συνθήκες"
    ],
    "correct": 0,
    "feedback": "Πριν από την εκκίνηση η θερμοκρασία ψυκτικού μπορεί να είναι κοντά στη θερμοκρασία περιβάλλοντος."
  },
  {
    "question": "Τι συμπεραίνουμε από μία ασυνήθιστη μεμονωμένη τιμή;",
    "options": [
      "Χρειάζεται έλεγχο και επιβεβαίωση",
      "Επιβεβαιώνεται αμέσως βλάβη του αισθητήρα που έδωσε την τιμή",
      "Αποδεικνύεται ότι η ECU χρειάζεται επαναπρογραμματισμό",
      "Αρκεί να διαγράψουμε την τιμή από την καταγραφή για σωστή διάγνωση"
    ],
    "correct": 0,
    "feedback": "Ένα μεμονωμένο δείγμα μπορεί να προέρχεται και από λάθος μέτρηση ή καταγραφή."
  },
  {
    "question": "Σε μια καταγραφή 14,0 – 14,1 – 6,2 – 14,0 V, τι ξεχωρίζει;",
    "options": [
      "Η μεμονωμένη τιμή 6,2 V",
      "Η τιμή 14,1 V, επειδή είναι το μέγιστο της καταγραφής",
      "Η μικρή διαφορά μεταξύ 14,0 V και 14,1 V",
      "Η επαναφορά στα 14,0 V, επειδή είναι η τελευταία μέτρηση"
    ],
    "correct": 0,
    "feedback": "Η τιμή 6,2 V διαφέρει έντονα από τις υπόλοιπες."
  },
  {
    "question": "Αν χαθεί μια τιμή αισθητήρα στο log, τι ελέγχουμε;",
    "options": [
      "Και τη σύνδεση ή τον τρόπο καταγραφής",
      "Αντικαθιστούμε τον αισθητήρα χωρίς να ελέγξουμε την επικοινωνία",
      "Ερμηνεύουμε το κενό της καταγραφής ως πραγματική τιμή 0",
      "Αποδίδουμε το κενό οπωσδήποτε σε βλάβη της μονάδας ECU"
    ],
    "correct": 0,
    "feedback": "Μια απώλεια καταγραφής δεν αποδεικνύει βλάβη αισθητήρα."
  },
  {
    "question": "Τι σημαίνει συσχέτιση δεδομένων;",
    "options": [
      "Συγκρίνω διαφορετικές μετρήσεις στην ίδια χρονική περίοδο",
      "Συγκρίνω την ίδια μέτρηση σε δύο οχήματα χωρίς να λάβω υπόψη τις συνθήκες",
      "Εξετάζω μόνο την ακραία τιμή μιας παραμέτρου, χωρίς άλλες μετρήσεις",
      "Υπολογίζω τον μέσο όρο μιας παραμέτρου χωρίς να εξετάζω πότε μεταβλήθηκε"
    ],
    "correct": 0,
    "feedback": "Η συσχέτιση δείχνει ποια συμβάντα εμφανίστηκαν μαζί."
  },
  {
    "question": "Αν μια απώλεια επικοινωνίας συμπίπτει με πτώση τάσης, τι κάνουμε πρώτα;",
    "options": [
      "Ελέγχουμε την τροφοδοσία και τις σχετικές μετρήσεις",
      "Θεωρούμε οριστική τη βλάβη του CAN μόνο από τη χρονική σύμπτωση",
      "Επαναπρογραμματίζουμε αμέσως τις ECU χωρίς έλεγχο τάσης",
      "Αποκλείουμε την τροφοδοσία ως πιθανή αιτία επειδή εμφανίστηκε DTC επικοινωνίας"
    ],
    "correct": 0,
    "feedback": "Η συσχέτιση υποδεικνύει έλεγχο τροφοδοσίας, δεν αποδεικνύει από μόνη της αιτία."
  },
  {
    "question": "Τι είναι μια τεχνική υπόθεση;",
    "options": [
      "Μια πιθανή αιτία που πρέπει να ελεγχθεί",
      "Η οριστική αιτία που δηλώνει ένας DTC χωρίς επιπλέον έλεγχο",
      "Μια εκτίμηση που γίνεται βεβαιότητα μόλις επαναληφθεί το σύμπτωμα",
      "Η εντολή αντικατάστασης εξαρτήματος πριν από τις μετρήσεις"
    ],
    "correct": 0,
    "feedback": "Η υπόθεση χρειάζεται επιβεβαίωση με κατάλληλο έλεγχο."
  },
  {
    "question": "Πότε προχωρούμε σε επισκευή;",
    "options": [
      "Όταν έχουμε τεκμηριώσει όσο γίνεται την αιτία",
      "Μόλις εμφανιστεί οποιοσδήποτε αποθηκευμένος κωδικός βλάβης",
      "Μόλις περιγράψει ο οδηγός το σύμπτωμα, χωρίς επιβεβαίωση",
      "Όταν μία μόνο μέτρηση βρεθεί εκτός ορίου, χωρίς επανάληψη"
    ],
    "correct": 0,
    "feedback": "Η τεχνική τεκμηρίωση μειώνει άσκοπες αντικαταστάσεις."
  },
  {
    "question": "Τι χρησιμοποιεί μια ECU για να επεξεργάζεται δεδομένα;",
    "options": [
      "Προγραμματισμένο λογισμικό",
      "Την τιμή ενός μεμονωμένου αισθητήρα χωρίς υπολογισμούς",
      "Το κύκλωμα CAN High ως μονάδα επεξεργασίας εντολών",
      "Τη διαγνωστική θύρα OBD ως ενσωματωμένο επεξεργαστή"
    ],
    "correct": 0,
    "feedback": "Η ECU χρησιμοποιεί ενσωματωμένο λογισμικό για να αξιολογεί τις μετρήσεις και να εκτελεί εντολές."
  },
  {
    "question": "Γιατί μπορεί να δημοσιεύσει ενημέρωση ένας κατασκευαστής;",
    "options": [
      "Για διόρθωση σφαλμάτων ή βελτίωση ασφάλειας",
      "Για να επιδιορθώσει μηχανικά έναν φθαρμένο αισθητήρα",
      "Για να αποκαταστήσει μια κομμένη καλωδίωση CAN χωρίς επισκευή",
      "Για να εξαλείψει φυσική αστοχία ενεργοποιητή χωρίς αντικατάσταση"
    ],
    "correct": 0,
    "feedback": "Οι εγκεκριμένες ενημερώσεις εξυπηρετούν συγκεκριμένες ανάγκες."
  },
  {
    "question": "Τι πρέπει να εξασφαλιστεί πριν από επαναπρογραμματισμό ECU;",
    "options": [
      "Σωστή διαδικασία, συμβατότητα και κατάλληλη τροφοδοσία",
      "Αρχείο της ίδιας μάρκας, χωρίς έλεγχο του κωδικού ECU",
      "Τροφοδοσία από μπαταρία χωρίς έλεγχο σταθερότητας τάσης",
      "Σύνδεση διαγνωστικού και έναρξη χωρίς επαλήθευση διαδικασίας"
    ],
    "correct": 0,
    "feedback": "Η διαδικασία ενημέρωσης πρέπει να ακολουθεί τις οδηγίες κατασκευαστή."
  },
  {
    "question": "Τι σημαίνει OTA;",
    "options": [
      "Ασύρματη διανομή ενημέρωσης λογισμικού",
      "Αναβάθμιση ECU μέσω καλωδίου στη διαγνωστική θύρα",
      "Μεταφορά αρχείου ενημέρωσης αφού αφαιρεθεί η ECU από το όχημα",
      "Ενημέρωση λογισμικού αποκλειστικά κατά την επίσκεψη σε συνεργείο"
    ],
    "correct": 0,
    "feedback": "OTA = Over-the-Air, σε οχήματα που την υποστηρίζουν."
  },
  {
    "question": "Τι ελέγχει η αυθεντικότητα μιας ενημέρωσης;",
    "options": [
      "Ότι προέρχεται από έμπιστη πηγή",
      "Ότι το αρχείο έχει το σωστό μέγεθος σε megabyte",
      "Ότι η ενημέρωση είναι κατάλληλη για κάθε μοντέλο της ίδιας μάρκας",
      "Ότι η διαδικασία εγκατάστασης θα ολοκληρωθεί χωρίς διακοπή"
    ],
    "correct": 0,
    "feedback": "Η αυθεντικότητα συνδέεται με την προέλευση του λογισμικού."
  },
  {
    "question": "Τι σημαίνει ακεραιότητα δεδομένων;",
    "options": [
      "Ότι οι πληροφορίες δεν έχουν αλλοιωθεί χωρίς να εντοπιστεί",
      "Ότι μόνο ο νόμιμος χρήστης έχει δικαίωμα πρόσβασης στα δεδομένα",
      "Ότι η επικοινωνία παραμένει πάντοτε διαθέσιμη χωρίς διακοπές",
      "Ότι η προέλευση κάθε μηνύματος έχει ελεγχθεί από το δίκτυο"
    ],
    "correct": 0,
    "feedback": "Η ακεραιότητα αφορά τον εντοπισμό μη εξουσιοδοτημένων ή τυχαίων αλλαγών."
  },
  {
    "question": "Τι κάνει ένας έλεγχος δικαιωμάτων πρόσβασης;",
    "options": [
      "Επιτρέπει ενέργειες μόνο σε εξουσιοδοτημένους χρήστες ή μονάδες",
      "Ελέγχει αν κάθε πακέτο έφτασε χωρίς σφάλματα μετάδοσης",
      "Καθορίζει μόνο την ταχύτητα ανταλλαγής των δεδομένων",
      "Ενεργοποιεί αυτόματα κρυπτογράφηση για όλα τα μηνύματα"
    ],
    "correct": 0,
    "feedback": "Τα δικαιώματα ορίζουν ποιος μπορεί να δει ή να αλλάξει δεδομένα."
  },
  {
    "question": "Τι είναι η κυβερνοασφάλεια οχήματος;",
    "options": [
      "Προστασία ηλεκτρονικών συστημάτων και δεδομένων από κακόβουλες ενέργειες",
      "Η προστασία αποκλειστικά από ηλεκτρομαγνητικές παρεμβολές",
      "Η αποθήκευση κωδικών DTC μετά από ηλεκτρικές βλάβες",
      "Ο έλεγχος μόνο της μηχανικής ασφάλειας των συστημάτων πέδησης"
    ],
    "correct": 0,
    "feedback": "Η ασφάλεια αφορά και τα ψηφιακά συστήματα του οχήματος."
  },
  {
    "question": "Τι κάνουμε με άγνωστο αρχείο ενημέρωσης ECU;",
    "options": [
      "Δεν το εγκαθιστούμε πριν επαληθευτεί από επίσημη πηγή",
      "Το εγκαθιστούμε εφόσον το όνομα αρχείου ταιριάζει με την ECU",
      "Το εγκαθιστούμε εφόσον η ECU απαντά κανονικά στο διαγνωστικό",
      "Το εγκαθιστούμε αφού διαγράψουμε πρώτα τους κωδικούς DTC"
    ],
    "correct": 0,
    "feedback": "Μόνο εγκεκριμένο και συμβατό λογισμικό πρέπει να χρησιμοποιείται."
  },
  {
    "question": "Αν ένας έλεγχος ακεραιότητας αποτύχει, πώς ενεργούμε;",
    "options": [
      "Σταματάμε τη διαδικασία και διερευνούμε το αρχείο",
      "Ξαναρχίζουμε την εγκατάσταση χωρίς νέο έλεγχο του αρχείου",
      "Παρακάμπτουμε τον έλεγχο ακεραιότητας αν η έκδοση φαίνεται σωστή",
      "Συνεχίζουμε εφόσον δεν υπάρχει ακόμη κωδικός βλάβης"
    ],
    "correct": 0,
    "feedback": "Η αλλοίωση απαιτεί διερεύνηση, όχι παράκαμψη ελέγχων."
  },
  {
    "question": "Γιατί κρατάμε αρχεία συμβάντων ασφάλειας;",
    "options": [
      "Για να ερευνούμε τι έγινε και πότε",
      "Για να αντικαθιστούν τους ελέγχους εξουσιοδότησης πρόσβασης",
      "Για να αποδεικνύουν την αιτία μιας επίθεσης χωρίς ανάλυση",
      "Για να εμποδίζουν από μόνα τους κάθε μελλοντικό περιστατικό"
    ],
    "correct": 0,
    "feedback": "Τα συμβάντα βοηθούν στην τεχνική διερεύνηση."
  },
  {
    "question": "Ποια είναι η σωστή νοοτροπία διαγνωστικού ελέγχου;",
    "options": [
      "Διαβάζω στοιχεία, συσχετίζω και επιβεβαιώνω με μετρήσεις",
      "Θεωρώ έναν DTC οριστική διάγνωση και αντικαθιστώ το εξάρτημα",
      "Επιλέγω πρώτα το πιθανότερο εξάρτημα χωρίς έλεγχο συνθηκών",
      "Εξετάζω μόνο την τιμή εκτός ορίου, χωρίς να δω τα υπόλοιπα δεδομένα"
    ],
    "correct": 0,
    "feedback": "Η διάγνωση είναι τεκμηριωμένη διαδικασία, όχι μαντεψιά."
  }
];

  const moduleData = [
  {
    "title": "Τι είναι τα δεδομένα;",
    "meta": "αισθητήρες · εντολές · διαγνωστικά",
    "start": 0,
    "end": 6
  },
  {
    "title": "Καταγραφές και συνθήκες",
    "meta": "logs · χρόνος · αποθήκευση",
    "start": 6,
    "end": 12
  },
  {
    "title": "Ερμηνεία και έλεγχος",
    "meta": "ασυνήθιστες τιμές · συσχέτιση",
    "start": 12,
    "end": 18
  },
  {
    "title": "Λογισμικό και ενημερώσεις",
    "meta": "ECU · OTA · επαναπρογραμματισμός",
    "start": 18,
    "end": 24
  },
  {
    "title": "Ακεραιότητα και ασφάλεια",
    "meta": "γνησιότητα · εξουσιοδότηση · προστασία",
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
      ? "Τεστ Μαθήματος 9"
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
