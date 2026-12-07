const lessonTest = document.querySelector("[data-lesson-deck]");

if (lessonTest) {
  const quizData = [
  {
    "question": "Σε ένα κύκλωμα ψύξης, ο αισθητήρας μετρά τη θερμοκρασία και ο ανεμιστήρας ενεργοποιείται όταν χρειάζεται. Ποιος περιγράφει σωστά τη διαδικασία;",
    "options": [
      "Η ECU μετρά απευθείας τη θερμοκρασία και ο αισθητήρας οδηγεί τον ανεμιστήρα.",
      "Ο ανεμιστήρας ερμηνεύει τη μέτρηση και ενημερώνει μετά την ECU.",
      "Ο αισθητήρας μετρά και το Gateway αποφασίζει πάντα πότε θα λειτουργήσει ο ανεμιστήρας.",
      "Ο αισθητήρας μετρά, η ECU αποφασίζει και ο ανεμιστήρας εκτελεί την εντολή."
    ],
    "correct": 3,
    "feedback": "Ο αισθητήρας συλλέγει τη μέτρηση, η ECU την επεξεργάζεται και δίνει εντολή στον ενεργοποιητή."
  },
  {
    "question": "Μια τάση αισθητήρα μεταβάλλεται ομαλά από 1,1 V έως 3,8 V. Πώς χαρακτηρίζεται το σήμα ως προς τη μορφή του;",
    "options": [
      "Ψηφιακό, επειδή η τιμή του εκφράζεται σε Volt.",
      "Ψηφιακό, επειδή μεταβάλλεται μέσα σε συγκεκριμένα όρια.",
      "Αναλογικό, επειδή μπορεί να πάρει ενδιάμεσες τιμές.",
      "Αναλογικό μόνο εάν η τάση παραμένει σταθερή στον χρόνο."
    ],
    "correct": 2,
    "feedback": "Η συνεχής μεταβολή ανάμεσα σε ενδιάμεσες τιμές είναι χαρακτηριστικό αναλογικού σήματος."
  },
  {
    "question": "Μια ECU μεταφέρει μία πληροφορία με τρία byte. Πόσα bit περιέχουν συνολικά αυτά τα τρία byte;",
    "options": [
      "12 bit.",
      "16 bit.",
      "24 bit.",
      "32 bit."
    ],
    "correct": 2,
    "feedback": "Κάθε byte αποτελείται από 8 bit. Επομένως 3 × 8 = 24 bit."
  },
  {
    "question": "Ένα δίκτυο επικοινωνεί σωστά στο συνεργείο αλλά παρουσιάζει περιστασιακές αλλοιώσεις μηνυμάτων όταν λειτουργεί μια ισχυρή ηλεκτρική συσκευή. Ποια εξήγηση αξίζει πρώτα να διερευνηθεί;",
    "options": [
      "Ηλεκτρομαγνητική παρεμβολή ή προβληματική σύνδεση του δικτύου.",
      "Ανεπαρκές εύρος ζώνης, χωρίς να υπάρχει ανάγκη ελέγχου της καλωδίωσης.",
      "Λανθασμένη αρίθμηση των DTC, που αλλάζει το φυσικό σήμα.",
      "Μεγάλο φορτίο μηνυμάτων, που θα ελεγχόταν ακόμη και χωρίς ηλεκτρική παρεμβολή."
    ],
    "correct": 0,
    "feedback": "Ο θόρυβος και η ποιότητα των συνδέσεων μπορούν να επηρεάσουν την ακεραιότητα των σημάτων."
  },
  {
    "question": "Η ταχύτητα του οχήματος χρησιμοποιείται από τον πίνακα οργάνων και από άλλες ECU. Γιατί είναι χρήσιμο ένα κοινό δίκτυο επικοινωνίας;",
    "options": [
      "Αυξάνει αυτόματα την ακρίβεια κάθε αισθητήρα χωρίς βαθμονόμηση.",
      "Επιτρέπει σε πολλές μονάδες να λαμβάνουν την πληροφορία χωρίς ξεχωριστή καλωδίωση αισθητήρα προς καθεμία.",
      "Αντικαθιστά την ανάγκη για τοπική τροφοδοσία των ηλεκτρονικών μονάδων.",
      "Μετατρέπει κάθε μήνυμα από μόνο του σε εντολή λειτουργίας ενεργοποιητή."
    ],
    "correct": 1,
    "feedback": "Η πολυπλεξία περιορίζει τις ξεχωριστές γραμμές και επιτρέπει κοινή αξιοποίηση δεδομένων."
  },
  {
    "question": "Στο διάγραμμα ενός αυτοκινήτου, όλες οι μονάδες συνδέονται με ξεχωριστή γραμμή σε έναν κεντρικό κόμβο. Ποια τοπολογία βλέπουμε;",
    "options": [
      "Δακτυλίου.",
      "Αστέρα.",
      "Κοινού διαύλου.",
      "Σύνδεσης σημείο προς σημείο μεταξύ γειτονικών μονάδων."
    ],
    "correct": 1,
    "feedback": "Στον αστέρα οι συνδέσεις συγκεντρώνονται σε κεντρικό κόμβο."
  },
  {
    "question": "Μια πληροφορία πρέπει να μεταφερθεί από υποδίκτυο CAN σε υποδίκτυο Automotive Ethernet. Ποια μονάδα αναλαμβάνει συνήθως τη διασύνδεση;",
    "options": [
      "Gateway που προωθεί κατάλληλα την απαιτούμενη πληροφορία μεταξύ δικτύων.",
      "PHY που μεταβάλλει την ηλεκτρική μορφή μέσα στο ίδιο φυσικό μέσο.",
      "Τερματική αντίσταση που προσαρμόζει την ηλεκτρική γραμμή στο άκρο.",
      "Ethernet switch που προωθεί μόνο πλαίσια μεταξύ θυρών Ethernet."
    ],
    "correct": 0,
    "feedback": "Το Gateway μπορεί να διασυνδέει διαφορετικά πρωτόκολλα, επιλέγοντας και προσαρμόζοντας την ανταλλαγή δεδομένων."
  },
  {
    "question": "Σε ένα κλασικό δίκτυο CAN δύο αγωγών, γιατί ο δέκτης εξετάζει τη διαφορά σήματος CAN High–CAN Low;",
    "options": [
      "Για να μπορεί να ξεχωρίζει τις καταστάσεις ακόμη και παρουσία κοινού ηλεκτρικού θορύβου.",
      "Για να λαμβάνει την ίδια πληροφορία δύο φορές με διαφορετικό ID.",
      "Για να συγκρίνει την τάση δύο ανεξάρτητων γραμμών τροφοδοσίας.",
      "Για να αντισταθμίζει σφάλματα χρονισμού μόνο με σύγκριση των δύο αγωγών."
    ],
    "correct": 0,
    "feedback": "Η διαφορική λήψη περιορίζει την επίδραση θορύβου που επηρεάζει παρόμοια και τους δύο αγωγούς."
  },
  {
    "question": "Σε τυπικό δίαυλο CAN με δύο τερματικές αντιστάσεις 120 Ω, μία σε κάθε άκρο, ποια ονομαστική αντίσταση μετράμε συνολικά μεταξύ CAN H και CAN L με το δίκτυο χωρίς τροφοδοσία και όταν η μέτρηση επιτρέπεται;",
    "options": [
      "Περίπου 120 Ω.",
      "Περίπου 60 Ω.",
      "Περίπου 240 Ω.",
      "Περίπου 30 Ω."
    ],
    "correct": 1,
    "feedback": "Οι δύο αντιστάσεις 120 Ω είναι παράλληλες: η ισοδύναμη αντίσταση είναι 60 Ω."
  },
  {
    "question": "Δύο ECU ξεκινούν ταυτόχρονα μετάδοση στο CAN. Στην ίδια θέση η πρώτη μεταδίδει κυρίαρχο 0 και η δεύτερη υποχωρητικό 1. Τι θα εμφανιστεί στον δίαυλο;",
    "options": [
      "Το κυρίαρχο 0.",
      "Το υποχωρητικό 1.",
      "Το bit που στάλθηκε πρώτο χρονικά από κάποια ECU.",
      "Το υποχωρητικό bit αν το ID του μηνύματος είναι μεγαλύτερο."
    ],
    "correct": 0,
    "feedback": "Στο CAN το κυρίαρχο bit επικρατεί του υποχωρητικού και επιτρέπει τη διαιτησία."
  },
  {
    "question": "Δύο τυπικά μηνύματα CAN ίδιας μορφής διεκδικούν ταυτόχρονα τον δίαυλο. Τα ID τους είναι 0x120 και 0x180. Ποιο κερδίζει τη διαιτησία;",
    "options": [
      "Το 0x180, επειδή το μεγαλύτερο ID έχει προτεραιότητα.",
      "Εκείνο που μεταφέρει περισσότερα byte δεδομένων.",
      "Το 0x120, επειδή έχει μικρότερη αριθμητική τιμή.",
      "Εκείνο που έχει μικρότερο DLC, ανεξάρτητα από το ID."
    ],
    "correct": 2,
    "feedback": "Στη διαιτησία του κλασικού CAN μικρότερο αριθμητικό αναγνωριστικό σημαίνει υψηλότερη προτεραιότητα."
  },
  {
    "question": "Σε ένα πλαίσιο CAN θέλουμε να ελέγξουμε αν τα bit του μηνύματος αλλοιώθηκαν κατά τη μετάδοση. Ποιο πεδίο σχετίζεται άμεσα με αυτόν τον έλεγχο;",
    "options": [
      "DLC.",
      "ACK.",
      "CRC.",
      "ID."
    ],
    "correct": 2,
    "feedback": "Το CRC χρησιμοποιείται για έλεγχο ακεραιότητας. Το DLC δηλώνει μήκος, το ACK επιβεβαίωση λήψης και το ID αναγνωριστικό."
  },
  {
    "question": "Το διαγνωστικό δεν επικοινωνεί με τη μονάδα ABS, ενώ άλλες ECU απαντούν. Ποιο είναι το καταλληλότερο αρχικό σχέδιο ελέγχου;",
    "options": [
      "Άμεση αντικατάσταση της ABS με βάση την απουσία επικοινωνίας.",
      "Επιβεβαίωση τροφοδοσίας, γείωσης, συνδέσεων και κατάστασης επικοινωνίας της ABS.",
      "Διαγραφή των DTC των άλλων ECU χωρίς αποθήκευση των στοιχείων.",
      "Αλλαγή του Gateway πριν επιβεβαιωθεί ποιο τμήμα του δικτύου έχει πρόβλημα."
    ],
    "correct": 1,
    "feedback": "Η απουσία επικοινωνίας μπορεί να οφείλεται σε παροχή, γείωση, καλωδίωση ή δίκτυο και δεν αποδεικνύει βλάβη της ECU."
  },
  {
    "question": "Μια μονάδα CAN εμφανίζει κατάσταση bus-off μετά από επανειλημμένα σφάλματα. Τι σημαίνει αυτό για τη λειτουργία της;",
    "options": [
      "Περιορίζει τη συμμετοχή της στον δίαυλο λόγω των συσσωρευμένων σφαλμάτων.",
      "Αλλάζει αυτομάτως πρωτόκολλο και συνεχίζει σε LIN.",
      "Δηλώνει μόνο χαμηλή τάση μπαταρίας χωρίς επιπτώσεις στην επικοινωνία.",
      "Καταργεί προσωρινά τις τερματικές αντιστάσεις του δικτύου."
    ],
    "correct": 0,
    "feedback": "Το bus-off είναι κατάσταση προστασίας σε ελεγκτή CAN μετά από υπερβολικά σφάλματα."
  },
  {
    "question": "Σε ένα δίκτυο LIN η επικοινωνία δεν γίνεται με ελεύθερο ανταγωνισμό όλων των μονάδων. Τι καθορίζει πότε στέλνει την απάντησή της μια απλή περιφερειακή μονάδα;",
    "options": [
      "Η μονάδα με το μικρότερο αριθμητικό ID όπως στο CAN.",
      "Ένας κεντρικός Ethernet switch που κρατά τη σειρά όλων των σημάτων.",
      "Η αλληλουχία των μηνυμάτων σύμφωνα με προτεραιότητα ταυτότητας πλαισίου.",
      "Το πρόγραμμα επικοινωνίας που οργανώνει η κύρια μονάδα LIN."
    ],
    "correct": 3,
    "feedback": "Στο LIN η κύρια μονάδα οργανώνει την επικοινωνία μέσω προκαθορισμένου χρονοπρογράμματος."
  },
  {
    "question": "Ένας κατασκευαστής σχεδιάζει ένα απλό σύστημα ρύθμισης καθρέφτη με χαμηλές απαιτήσεις μετάδοσης και κόστος. Ποια επιλογή ταιριάζει περισσότερο;",
    "options": [
      "FlexRay για στατικό χρονισμό σε κάθε εντολή του καθρέφτη.",
      "Automotive Ethernet 1000BASE-T1 για κάθε κίνηση του μοτέρ.",
      "CAN με πρόσθετο κεντρικό Gateway αποκλειστικά για την κίνηση του καθρέφτη.",
      "LIN, όταν η αρχιτεκτονική της εφαρμογής το υποστηρίζει."
    ],
    "correct": 3,
    "feedback": "Το LIN είναι οικονομική λύση για απλά υποσυστήματα αμαξώματος."
  },
  {
    "question": "Μέσα στην ίδια ECU δύο ολοκληρωμένα κυκλώματα ανταλλάσσουν σύντομα δεδομένα σε πολύ μικρή απόσταση. Ποιο από τα πρωτόκολλα που μάθαμε χρησιμοποιείται συχνά σε τέτοια περίπτωση;",
    "options": [
      "SAE J1850.",
      "FlexRay.",
      "I²C.",
      "MOST."
    ],
    "correct": 2,
    "feedback": "Το I²C χρησιμοποιείται κυρίως για επικοινωνία μεταξύ ολοκληρωμένων στην ίδια συσκευή ή πλακέτα."
  },
  {
    "question": "Σε παλαιότερο όχημα το διαγνωστικό δεν επικοινωνεί μέσω CAN. Ποια σκέψη είναι πιο τεκμηριωμένη πριν κρίνουμε τη βλάβη;",
    "options": [
      "Να θεωρήσουμε ότι όλα τα οχήματα χρησιμοποιούν υποχρεωτικά CAN μέσω της OBD.",
      "Να επιβεβαιώσουμε από την τεκμηρίωση ποιο πρωτόκολλο διάγνωσης υποστηρίζει το συγκεκριμένο όχημα.",
      "Να ελέγξουμε μόνο αν υπάρχει MOST, επειδή ήταν το καθολικό διαγνωστικό δίκτυο.",
      "Να καταλήξουμε σε βλάβη της ECU επειδή λείπει η επικοινωνία μέσω CAN."
    ],
    "correct": 1,
    "feedback": "Παλαιότερα οχήματα μπορεί να χρησιμοποιούν διαφορετικά διαγνωστικά πρωτόκολλα· ελέγχουμε συμβατότητα και προδιαγραφές."
  },
  {
    "question": "Σε αυτοκίνητο με δακτύλιο MOST δεν λειτουργεί ο ενισχυτής ήχου. Ποια είναι η ορθότερη αρχική διερεύνηση;",
    "options": [
      "Έλεγχος τροφοδοσίας και συνέχειας επικοινωνίας του κυκλώματος MOST πριν από αντικατάσταση μονάδας.",
      "Αντικατάσταση του ενισχυτή επειδή βρίσκεται στο τέλος του δακτυλίου.",
      "Έλεγχος μόνο των ρυθμίσεων ήχου, χωρίς έλεγχο επικοινωνίας των συσκευών.",
      "Έλεγχος μόνο του ενισχυτή, αγνοώντας τις υπόλοιπες μονάδες του δακτυλίου."
    ],
    "correct": 0,
    "feedback": "Σε τοπολογία δακτυλίου μία αστοχία σύνδεσης μπορεί να επηρεάσει περισσότερες μονάδες· χρειάζεται διάγνωση."
  },
  {
    "question": "Ποια διατύπωση συγκρίνει σωστά τα δύο φυσικά μέσα που μπορεί να χρησιμοποιεί το MOST, ανάλογα με την έκδοση;",
    "options": [
      "Και τα δύο μέσα μεταφέρουν μόνο ρεύμα τροφοδοσίας στις μονάδες.",
      "Η οπτική ίνα μεταφέρει ηλεκτρική τάση και ο χαλκός παλμούς φωτός.",
      "Το μέσο καθορίζει μόνο το χρώμα του συνδέσμου, όχι τον τρόπο μετάδοσης.",
      "Η οπτική ίνα μεταφέρει φωτεινά σήματα, ενώ η χάλκινη σύνδεση ηλεκτρικά σήματα."
    ],
    "correct": 3,
    "feedback": "Η οπτική και η ηλεκτρική μετάδοση χρησιμοποιούν διαφορετική φυσική μορφή σήματος."
  },
  {
    "question": "Στο στατικό τμήμα ενός κύκλου FlexRay ορισμένα μηνύματα στέλνονται σε προκαθορισμένα slots. Τι επιτυγχάνεται κυρίως;",
    "options": [
      "Διαιτησία με προτεραιότητα στο μικρότερο ID όπως στο CAN.",
      "Μεγαλύτερο ωφέλιμο φορτίο ανεξάρτητα από το διαθέσιμο εύρος ζώνης.",
      "Υποχρεωτικά ακριβώς τέσσερα slots σε κάθε δίκτυο FlexRay.",
      "Προβλέψιμος χρόνος μετάδοσης για αυτά τα μηνύματα."
    ],
    "correct": 3,
    "feedback": "Στο στατικό τμήμα τα χρονικά παράθυρα είναι προγραμματισμένα, επομένως ο χρονισμός είναι προβλέψιμος."
  },
  {
    "question": "Ένα δίκτυο FlexRay έχει τα κανάλια A και B και ο κατασκευαστής τα χρησιμοποιεί για την αποστολή της ίδιας κρίσιμης πληροφορίας. Ποιος είναι ο βασικός στόχος;",
    "options": [
      "Υποχρεωτικός διπλασιασμός των διαφορετικών μηνυμάτων ανά κύκλο.",
      "Πλεονασμός επικοινωνίας σε περίπτωση αστοχίας καναλιού.",
      "Κατανομή διαφορετικών δεδομένων στα δύο κανάλια για επιπλέον εύρος ζώνης.",
      "Αντικατάσταση των στατικών slots με ελεύθερη διαιτησία CAN."
    ],
    "correct": 1,
    "feedback": "Τα δύο κανάλια μπορούν, εφόσον έτσι σχεδιαστεί το σύστημα, να προσφέρουν ανθεκτικότητα μέσω πλεονασμού."
  },
  {
    "question": "Μια μονάδα πρέπει να μεταφέρει συνεχή ροή δεδομένων από πολλές κάμερες σε υπολογιστή υποβοήθησης οδήγησης. Ποιο δίκτυο από όσα διδαχθήκαμε ταιριάζει περισσότερο στην απαίτηση υψηλού όγκου;",
    "options": [
      "LIN με προγραμματισμένο κύκλο για κάθε κάμερα.",
      "FlexRay με προβλέψιμα χρονικά slots για κάθε ροή.",
      "Automotive Ethernet.",
      "MOST150 σε δακτύλιο πολυμέσων για το σύνολο των καμερών."
    ],
    "correct": 2,
    "feedback": "Το Automotive Ethernet έχει κατάλληλο εύρος ζώνης για μεγάλο όγκο δεδομένων, ανάλογα με την έκδοση."
  },
  {
    "question": "Ένα σύστημα Ethernet έχει αρκετή ταχύτητα, αλλά ορισμένα κρίσιμα μηνύματα πρέπει να φτάνουν μέσα σε προβλέψιμα χρονικά όρια. Ποια τεχνολογία σχετίζεται άμεσα με αυτή την ανάγκη;",
    "options": [
      "PHY υψηλότερης ταχύτητας χωρίς χρονικό προγραμματισμό.",
      "TSN.",
      "Ethernet switch με απλή προώθηση πλαισίων ανά θύρα.",
      "Προτεραιότητες κυκλοφορίας χωρίς εγγυημένο χρονικό παράθυρο."
    ],
    "correct": 1,
    "feedback": "Οι δυνατότητες TSN παρέχουν μηχανισμούς χρονισμού και διαχείρισης κυκλοφορίας στο Ethernet όταν υλοποιούνται."
  },
  {
    "question": "Μια καταγραφή αισθητήρα θερμοκρασίας δείχνει διαδοχικά 89 °C, 91 °C, −40 °C και 90 °C. Ποιο συμπέρασμα είναι πιο σωστό;",
    "options": [
      "Η μία τιμή αποδεικνύει ότι ο αισθητήρας έχει υποστεί μόνιμη βλάβη.",
      "Η καταγραφή αποδεικνύει ότι ο κινητήρας βρέθηκε πραγματικά στους −40 °C.",
      "Η βλάβη επιβεβαιώνεται μόνο αν διαγραφεί όλο το αρχείο καταγραφής.",
      "Η μεμονωμένη ασυνήθιστη τιμή χρειάζεται έλεγχο μαζί με το κύκλωμα και άλλα δεδομένα."
    ],
    "correct": 3,
    "feedback": "Οι ασυνήθιστες μετρήσεις αποτελούν ένδειξη προς διερεύνηση, όχι αυτόματη διάγνωση."
  },
  {
    "question": "Πριν από ενημέρωση λογισμικού ECU, ποια πρακτική μειώνει τον κίνδυνο αποτυχίας της διαδικασίας;",
    "options": [
      "Εγκεκριμένο αρχείο, σωστή διαδικασία και σταθερή τροφοδοσία σύμφωνα με τις οδηγίες.",
      "Χρήση οποιουδήποτε αρχείου έχει παρόμοιο όνομα με το μοντέλο.",
      "Διακοπή της τροφοδοσίας μόλις αρχίσει η μεταφορά για αποφόρτιση.",
      "Παράκαμψη των ελέγχων συμβατότητας εφόσον η ECU απαντά στο διαγνωστικό."
    ],
    "correct": 0,
    "feedback": "Οι ενημερώσεις ECU απαιτούν συμβατό λογισμικό, σωστά βήματα και κατάλληλες συνθήκες τροφοδοσίας."
  },
  {
    "question": "Στη διαχείριση δεδομένων οχήματος, ποιο παράδειγμα αφορά ειδικά την ακεραιότητα των πληροφοριών;",
    "options": [
      "Περιορισμό του ποιος μπορεί να δει προσωπικές πληροφορίες του οδηγού.",
      "Έλεγχο ότι τα δεδομένα δεν αλλοιώθηκαν ή τροποποιήθηκαν χωρίς έγκριση.",
      "Διατήρηση διαθέσιμης σύνδεσης όταν αστοχήσει ένας σύνδεσμος.",
      "Έλεγχο πρόσβασης ώστε μη εξουσιοδοτημένα πρόσωπα να μη διαβάζουν δεδομένα."
    ],
    "correct": 1,
    "feedback": "Η ακεραιότητα αφορά την ορθότητα και τη μη εξουσιοδοτημένη τροποποίηση δεδομένων· διαφέρει από εμπιστευτικότητα και διαθεσιμότητα."
  },
  {
    "question": "Ένα διαγνωστικό OBD-II ανάβει κανονικά από την υποδοχή αλλά δεν λαμβάνει δεδομένα από το όχημα. Τι συμπεραίνουμε;",
    "options": [
      "Η τροφοδοσία του εργαλείου δεν αποδεικνύει ότι λειτουργεί και η επικοινωνία.",
      "Η σύνδεση με το πρωτόκολλο είναι επιτυχής, αλλά η ECU δεν έχει διαγνωστικούς κωδικούς.",
      "Η τάση τροφοδοσίας αποδεικνύει ότι όλες οι ακίδες της υποδοχής έχουν καλή επαφή.",
      "Η απουσία δεδομένων δείχνει αναγκαστικά ασυμβατότητα του διαγνωστικού με το όχημα."
    ],
    "correct": 0,
    "feedback": "Η τροφοδοσία και η μετάδοση δεδομένων είναι διαφορετικές λειτουργίες της διαγνωστικής σύνδεσης."
  },
  {
    "question": "Ένα όχημα εμφανίζει DTC P0301 και ο κινητήρας τρέμει στο ρελαντί. Ποια ερμηνεία είναι τεκμηριωμένη;",
    "options": [
      "Έχει επιβεβαιωθεί πρόβλημα μπουζί στον κύλινδρο 1 χωρίς άλλη δοκιμή.",
      "Έχει επιβεβαιωθεί μηχανική βλάβη βαλβίδας χωρίς μετρήσεις.",
      "Υπάρχει ένδειξη αστοχίας καύσης στον κύλινδρο 1, αλλά η αιτία χρειάζεται ελέγχους.",
      "Έχει εντοπιστεί ήδη χαλασμένο μπεκ στον κύλινδρο 1 από τον κωδικό μόνο."
    ],
    "correct": 2,
    "feedback": "Ο P0301 δείχνει εντοπισμένη αστοχία καύσης στον κύλινδρο 1, όχι από μόνος του το υπαίτιο εξάρτημα."
  },
  {
    "question": "Μετά από επισκευή μιας βλάβης επικοινωνίας ECU, ποια ακολουθία ολοκληρώνει σωστά τη διαγνωστική εργασία;",
    "options": [
      "Νέα σάρωση DTC χωρίς έλεγχο αν το αρχικό σύμπτωμα εξαφανίστηκε.",
      "Μόνο μέτρηση τάσης στην ECU χωρίς δοκιμή της επικοινωνίας μετά την επισκευή.",
      "Δοκιμή σε στάση χωρίς έλεγχο της λειτουργίας υπό τις συνθήκες του προβλήματος.",
      "Επαναληπτικός έλεγχος επικοινωνίας, λειτουργική δοκιμή και επιβεβαίωση ότι το σύμπτωμα εξαφανίστηκε."
    ],
    "correct": 3,
    "feedback": "Η επισκευή ολοκληρώνεται με επαλήθευση των λειτουργιών και της επικοινωνίας, όχι μόνο με διαγραφή σφαλμάτων."
  }
];

  const moduleData = [
  {
    "title": "Βασικές αρχές και τοπολογίες",
    "meta": "αισθητήρες · σήματα · bit · καλωδίωση · τοπολογίες",
    "start": 0,
    "end": 6
  },
  {
    "title": "Gateway και βασική λειτουργία CAN",
    "meta": "διασύνδεση · CAN H/L · 120 Ω · διαιτησία · CRC",
    "start": 6,
    "end": 12
  },
  {
    "title": "Διαγνωστική σκέψη και LIN",
    "meta": "έλεγχος ECU · bus-off · LIN · I²C · παλαιότερα πρωτόκολλα",
    "start": 12,
    "end": 18
  },
  {
    "title": "MOST, FlexRay και Automotive Ethernet",
    "meta": "πολυμέσα · slots · κανάλια · T1 · TSN",
    "start": 18,
    "end": 24
  },
  {
    "title": "Δεδομένα, ασφάλεια και OBD",
    "meta": "καταγραφές · λογισμικό · ακεραιότητα · DTC · διάγνωση",
    "start": 24,
    "end": 30
  }
];

  const letters = ["Α", "Β", "Γ", "Δ"];
  // 30 ερωτήσεις: 8 Α, 8 Β, 7 Γ, 7 Δ σε κάθε νέα προσπάθεια.
  // Οι θέσεις ανακατεύονται ώστε το μοτίβο να μην είναι προβλέψιμο.
  const targetPositions = [...Array(8).fill(0), ...Array(8).fill(1), ...Array(7).fill(2), ...Array(7).fill(3)];
  const randomize = array => {
    for (let i=array.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [array[i],array[j]]=[array[j],array[i]];
    }
  };
  for(let attempts=0;attempts<30;attempts++) {
    randomize(targetPositions);
    if(targetPositions.every((pos,i) => i < 2 || !(pos===targetPositions[i-1] && pos===targetPositions[i-2]))) break;
  }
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
      ? "Τεστ Μαθήματος 11"
      : "Επανάληψη Μαθημάτων 1–10 · Διαφάνεια " + currentSlide.textContent;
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
      // Ανακατεύουμε τις επιλογές, αλλά ελέγχουμε ισόρροπα την τελική θέση της σωστής απάντησης.
      const shuffledOptions = item.options.map((option, originalIndex) => ({ option, originalIndex }));
      randomize(shuffledOptions);
      const wantedPosition = targetPositions[index];
      const actualPosition = shuffledOptions.findIndex(entry => entry.originalIndex === item.correct);
      [shuffledOptions[wantedPosition], shuffledOptions[actualPosition]] = [shuffledOptions[actualPosition], shuffledOptions[wantedPosition]];
      fieldset.dataset.correct = String(wantedPosition);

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
      resultMessage.textContent = "Κατανοείς τις βασικές έννοιες δικτύων οχήματος και την τεκμηριωμένη διαγνωστική σκέψη.";
    } else if (score >= 24) {
      statusTarget.textContent = "Επιτυχής ολοκλήρωση";
      resultMessage.textContent = "Πέρασες το τεστ. Δες τις εξηγήσεις στις λανθασμένες απαντήσεις πριν προχωρήσεις.";
    } else if (score >= 18) {
      statusTarget.textContent = "Χρειάζεται στοχευμένη επανάληψη";
      resultMessage.textContent = "Επανέλαβε τις διαφάνειες για σήματα, CAN, άλλα δίκτυα και διαγνωστικές διαδικασίες.";
    } else {
      statusTarget.textContent = "Χρειάζεται επανάληψη του μαθήματος";
      resultMessage.textContent = "Δες ξανά τις βασικές έννοιες, τα δίκτυα οχήματος και τις αρχές OBD/DTC.";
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
