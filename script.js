const quizQuestions = {
    facile: [
        { theme: "Informatique", question: "Que signifie CPU ?", answers: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], correct: 0 },
        { theme: "Géographie", question: "Quelle est la capitale de la France ?", answers: ["Lyon", "Paris", "Marseille", "Nice"], correct: 1 },
        { theme: "Sciences", question: "Combien de pattes possède une araignée ?", answers: ["4", "6", "8", "10"], correct: 2 },
        { theme: "Mathématiques", question: "Combien font 8 × 7 ?", answers: ["48", "54", "56", "64"], correct: 2 },
        { theme: "Histoire", question: "En quelle année a commencé la Seconde Guerre mondiale ?", answers: ["1914", "1939", "1945", "1950"], correct: 1 },
        { theme: "Informatique", question: "Quel périphérique permet de saisir du texte ?", answers: ["Écran", "Clavier", "Imprimante", "Haut-parleur"], correct: 1 },
        { theme: "Sciences", question: "Quelle planète est appelée planète rouge ?", answers: ["Vénus", "Mars", "Jupiter", "Saturne"], correct: 1 },
        { theme: "Géographie", question: "Quel est le plus grand océan du monde ?", answers: ["Atlantique", "Indien", "Pacifique", "Arctique"], correct: 2 },
        { theme: "Mathématiques", question: "Combien font 100 ÷ 10 ?", answers: ["5", "10", "20", "50"], correct: 1 },
        { theme: "Culture générale", question: "Combien y a-t-il de jours dans une semaine ?", answers: ["5", "6", "7", "8"], correct: 2 },
        { theme: "Informatique", question: "Que signifie HTML ?", answers: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Link"], correct: 0 },
        { theme: "Sciences", question: "Quel gaz les humains respirent-ils pour vivre ?", answers: ["Azote", "Oxygène", "Hydrogène", "Hélium"], correct: 1 },
        { theme: "Littérature", question: "Qui a écrit Les Misérables ?", answers: ["Victor Hugo", "Molière", "Voltaire", "Racine"], correct: 0 },
        { theme: "Géographie", question: "Quel est le plus grand continent ?", answers: ["Afrique", "Europe", "Asie", "Amérique"], correct: 2 },
        { theme: "Mathématiques", question: "Combien font 12 + 15 ?", answers: ["25", "26", "27", "28"], correct: 2 },
        { theme: "Informatique", question: "Quel appareil permet de déplacer le curseur ?", answers: ["Clavier", "Souris", "Imprimante", "Scanner"], correct: 1 },
        { theme: "Sciences", question: "À quelle température l’eau bout-elle au niveau de la mer ?", answers: ["50°C", "75°C", "100°C", "150°C"], correct: 2 },
        { theme: "Culture générale", question: "Combien de couleurs compte traditionnellement l’arc-en-ciel ?", answers: ["5", "6", "7", "8"], correct: 2 },
        { theme: "Histoire", question: "Quel monument se trouve à Paris ?", answers: ["Colisée", "Tour Eiffel", "Pyramides de Gizeh", "Taj Mahal"], correct: 1 },
        { theme: "Sport", question: "Combien de joueurs une équipe de football compte-t-elle sur le terrain ?", answers: ["9", "10", "11", "12"], correct: 2 }
    ],
    moyen: [
        { theme: "Informatique", question: "Quel langage est principalement utilisé pour créer des pages web dynamiques côté serveur ?", answers: ["HTML", "PHP", "CSS", "XML"], correct: 1 },
        { theme: "Réseaux", question: "Que signifie IP ?", answers: ["Internet Protocol", "Internal Program", "Information Process", "Internet Program"], correct: 0 },
        { theme: "Mathématiques", question: "Combien vaut la racine carrée de 144 ?", answers: ["10", "11", "12", "14"], correct: 2 },
        { theme: "Histoire", question: "En quelle année la Tunisie a-t-elle obtenu son indépendance ?", answers: ["1952", "1956", "1960", "1964"], correct: 1 },
        { theme: "Sciences", question: "Quel organe pompe le sang dans le corps humain ?", answers: ["Poumon", "Cœur", "Foie", "Rein"], correct: 1 },
        { theme: "Informatique", question: "Quel langage permet de structurer une page web ?", answers: ["HTML", "PHP", "SQL", "Python"], correct: 0 },
        { theme: "Réseaux", question: "Quel équipement permet de relier plusieurs réseaux ?", answers: ["Clavier", "Routeur", "Écran", "Scanner"], correct: 1 },
        { theme: "Mathématiques", question: "Combien vaut 15 % de 200 ?", answers: ["15", "20", "30", "40"], correct: 2 },
        { theme: "Littérature", question: "Qui a écrit Le Petit Prince ?", answers: ["Antoine de Saint-Exupéry", "Albert Camus", "Victor Hugo", "Jules Verne"], correct: 0 },
        { theme: "Géographie", question: "Quelle est la capitale du Canada ?", answers: ["Toronto", "Vancouver", "Ottawa", "Montréal"], correct: 2 },
        { theme: "Informatique", question: "Que signifie SQL ?", answers: ["Structured Query Language", "Simple Question Language", "System Quick Link", "Standard Quality Logic"], correct: 0 },
        { theme: "Sciences", question: "Quel est le symbole chimique de l’or ?", answers: ["Ag", "Au", "Fe", "Cu"], correct: 1 },
        { theme: "Histoire", question: "En quelle année le mur de Berlin est-il tombé ?", answers: ["1985", "1987", "1989", "1991"], correct: 2 },
        { theme: "Réseaux", question: "Quel protocole est principalement utilisé pour consulter des pages web sécurisées ?", answers: ["FTP", "HTTPS", "SMTP", "POP3"], correct: 1 },
        { theme: "Mathématiques", question: "Combien vaut 2 puissance 5 ?", answers: ["16", "24", "32", "64"], correct: 2 },
        { theme: "Culture générale", question: "Quelle organisation a été créée en 1945 pour favoriser la paix internationale ?", answers: ["OTAN", "ONU", "UE", "OPEP"], correct: 1 },
        { theme: "Informatique", question: "Quel logiciel est un système de gestion de bases de données relationnelles ?", answers: ["MySQL", "Photoshop", "PowerPoint", "Paint"], correct: 0 },
        { theme: "Sciences", question: "Quelle est la formule chimique de l’eau ?", answers: ["CO2", "H2O", "O2", "NaCl"], correct: 1 },
        { theme: "Emploi", question: "Que signifie CV dans le contexte professionnel ?", answers: ["Compte vérifié", "Curriculum Vitae", "Contrat variable", "Code virtuel"], correct: 1 },
        { theme: "Géographie", question: "Quel pays possède la ville de Marrakech ?", answers: ["Tunisie", "Algérie", "Maroc", "Égypte"], correct: 2 }
    ],
    difficile: [
        { theme: "Informatique", question: "Quelle structure de données fonctionne selon le principe FIFO ?", answers: ["Pile", "File", "Arbre", "Graphe"], correct: 1 },
        { theme: "Réseaux", question: "Combien de couches comporte le modèle OSI ?", answers: ["4", "5", "7", "8"], correct: 2 },
        { theme: "Informatique", question: "Quelle est la complexité moyenne d’une recherche dichotomique ?", answers: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1 },
        { theme: "Mathématiques", question: "Quelle est la dérivée de x² ?", answers: ["x", "2x", "x²", "2"], correct: 1 },
        { theme: "Bases de données", question: "Que signifie ACID en bases de données ?", answers: ["Atomicité, Cohérence, Isolation, Durabilité", "Analyse, Contrôle, Identification, Données", "Accès, Création, Information, Développement", "Automatisation, Calcul, Indexation, Distribution"], correct: 0 },
        { theme: "Informatique", question: "Quel algorithme de tri a une complexité moyenne de O(n log n) ?", answers: ["Tri à bulles", "Tri par sélection", "Tri fusion", "Tri par insertion"], correct: 2 },
        { theme: "Réseaux", question: "Quelle est la longueur d’une adresse IPv4 en bits ?", answers: ["16", "32", "64", "128"], correct: 1 },
        { theme: "Programmation", question: "Quel est le rôle principal d’une fonction récursive ?", answers: ["Appeler une autre application", "S’appeler elle-même", "Créer une base de données", "Compiler automatiquement"], correct: 1 },
        { theme: "Informatique", question: "Quel langage est principalement utilisé pour le développement Android natif ?", answers: ["HTML", "Java", "CSS", "SQL"], correct: 1 },
        { theme: "Mathématiques", question: "Combien vaut le logarithme décimal de 1000 ?", answers: ["2", "3", "4", "10"], correct: 1 },
        { theme: "Bases de données", question: "Quelle commande SQL permet de supprimer une table ?", answers: ["DELETE", "REMOVE", "DROP", "CLEAR"], correct: 2 },
        { theme: "Réseaux", question: "Quel protocole est utilisé pour l’attribution automatique des adresses IP ?", answers: ["DNS", "DHCP", "FTP", "SMTP"], correct: 1 },
        { theme: "Sciences", question: "Quelle est la vitesse approximative de la lumière dans le vide ?", answers: ["30 000 km/s", "150 000 km/s", "300 000 km/s", "500 000 km/s"], correct: 2 },
        { theme: "Programmation", question: "Quel principe de programmation consiste à cacher les détails internes d’un objet ?", answers: ["Héritage", "Encapsulation", "Compilation", "Récursivité"], correct: 1 },
        { theme: "Informatique", question: "Que signifie API ?", answers: ["Application Programming Interface", "Advanced Program Internet", "Automatic Process Integration", "Application Private Information"], correct: 0 },
        { theme: "Mathématiques", question: "Quelle est la valeur de 5 factorielle ?", answers: ["25", "60", "100", "120"], correct: 3 },
        { theme: "Réseaux", question: "Quel port est utilisé par défaut par HTTPS ?", answers: ["21", "25", "80", "443"], correct: 3 },
        { theme: "Bases de données", question: "Quelle propriété garantit qu’une clé étrangère référence une ligne existante ?", answers: ["Intégrité référentielle", "Atomicité", "Indexation", "Normalisation"], correct: 0 },
        { theme: "Programmation", question: "Quel est le résultat de 10 % 3 en Python ?", answers: ["0", "1", "2", "3"], correct: 1 },
        { theme: "Informatique", question: "Quel système de numération utilise uniquement 0 et 1 ?", answers: ["Décimal", "Octal", "Binaire", "Hexadécimal"], correct: 2 }
    ]
};

document.addEventListener("DOMContentLoaded", function () {
    const screens = document.querySelectorAll("[data-screen]");
    const notice = document.getElementById("notice");
    const startForm = document.getElementById("formStart");
    const nameInput = document.getElementById("prenom");
    const questionForm = document.getElementById("formQuiz");
    const answerList = document.getElementById("answerList");
    const nextButton = document.getElementById("btnSuivant");
    const timerLabel = document.getElementById("timer");
    const leaderboardBody = document.getElementById("leaderboardBody");
    const storageKey = "quizAventureClassement";
    const levelNames = {
        facile: "Facile",
        moyen: "Moyen",
        difficile: "Difficile"
    };
    const pointsPerQuestion = {
        facile: 10,
        moyen: 13,
        difficile: 14
    };

    let player = "";
    let level = "";
    let questions = [];
    let questionNumber = 0;
    let score = 0;
    let secondsLeft = 20;
    let timerId = null;
    let questionLocked = false;
    let audioContext = null;

    function initializeAudio() {
        const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
            return false;
        }

        try {
            audioContext = audioContext || new AudioContextConstructor();
            if (audioContext.state === "suspended") {
                audioContext.resume().catch(function () {
                    showNotice("Le navigateur a bloqué le son du quiz.");
                });
            }
            return true;
        } catch (error) {
            return false;
        }
    }

    function playTone(frequency, duration, delay) {
        if (!audioContext) {
            return;
        }

        try {
            const startAt = audioContext.currentTime + (delay || 0);
            const oscillator = audioContext.createOscillator();
            const volume = audioContext.createGain();

            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(frequency, startAt);
            volume.gain.setValueAtTime(0.0001, startAt);
            volume.gain.exponentialRampToValueAtTime(0.12, startAt + 0.01);
            volume.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
            oscillator.connect(volume);
            volume.connect(audioContext.destination);
            oscillator.start(startAt);
            oscillator.stop(startAt + duration + 0.01);
        } catch (error) {
            showNotice("Le son du quiz n’a pas pu être joué.");
        }
    }

    function playValidationSound() {
        playTone(660, 0.1);
    }

    function playFailureSound() {
        playTone(240, 0.16);
        playTone(180, 0.2, 0.16);
    }

    function showNotice(message) {
        notice.textContent = message;
        notice.hidden = message === "";
    }

    function showScreen(name) {
        screens.forEach(function (screen) {
            screen.hidden = screen.dataset.screen !== name;
        });
        showNotice("");
    }

    function readLeaderboard() {
        try {
            const stored = localStorage.getItem(storageKey);
            if (stored === null) {
                return [];
            }

            const records = JSON.parse(stored);
            if (!Array.isArray(records)) {
                throw new Error("Format de classement invalide");
            }

            return records.filter(function (record) {
                return record &&
                    typeof record.name === "string" &&
                    Number.isInteger(record.score) &&
                    typeof record.level === "string" &&
                    Object.prototype.hasOwnProperty.call(pointsPerQuestion, record.level);
            }).map(function (record) {
                if (record.scoreVersion === 2) {
                    return record;
                }

                const points = pointsPerQuestion[record.level];
                return {
                    ...record,
                    score: points ? record.score * points : record.score,
                    scoreVersion: 2
                };
            });
        } catch (error) {
            showNotice("Le classement local est indisponible dans ce navigateur.");
            return [];
        }
    }

    function saveResult() {
        const records = readLeaderboard();
        const normalizedName = player.trim().toLocaleLowerCase("fr");
        const existing = records.find(function (record) {
            return record.name.trim().toLocaleLowerCase("fr") === normalizedName;
        });
        const entry = {
            name: player,
            score: score,
            level: level,
            scoreVersion: 2,
            date: new Date().toISOString()
        };

        if (existing) {
            if (score > existing.score) {
                Object.assign(existing, entry);
            }
        } else {
            records.push(entry);
        }

        records.sort(function (a, b) {
            return b.score - a.score || a.name.localeCompare(b.name, "fr");
        });

        try {
            localStorage.setItem(storageKey, JSON.stringify(records));
        } catch (error) {
            showNotice("Le résultat est affiché, mais le classement n’a pas pu être sauvegardé.");
        }
    }

    function renderLeaderboard() {
        const records = readLeaderboard().slice(0, 5);
        leaderboardBody.replaceChildren();

        records.forEach(function (record, index) {
            const row = document.createElement("tr");
            const position = document.createElement("td");
            const name = document.createElement("td");
            const result = document.createElement("td");
            const difficulty = document.createElement("td");
            const medals = ["🥇", "🥈", "🥉"];

            position.textContent = (index + 1) + (medals[index] ? " " + medals[index] : "");
            name.textContent = record.name;
            const maximum = pointsPerQuestion[record.level] * 20;
            result.textContent = record.score + " / " + maximum + " points";
            difficulty.textContent = levelNames[record.level] || record.level;
            row.append(position, name, result, difficulty);
            leaderboardBody.appendChild(row);
        });

        document.getElementById("leaderboardEmpty").hidden = records.length !== 0;
        document.getElementById("leaderboardTable").hidden = records.length === 0;
    }

    function shuffle(items) {
        for (let index = items.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            const current = items[index];
            items[index] = items[swapIndex];
            items[swapIndex] = current;
        }
        return items;
    }

    function startQuestion() {
        const question = questions[questionNumber];
        questionLocked = false;
        secondsLeft = 20;
        timerLabel.textContent = secondsLeft;
        nextButton.disabled = false;
        document.getElementById("playerLabel").textContent = player;
        document.getElementById("levelLabel").textContent = levelNames[level];
        document.getElementById("currentScore").textContent = score;
        document.getElementById("themeLabel").textContent = question.theme;
        document.getElementById("questionLabel").textContent = question.question;
        answerList.replaceChildren();

        question.answers.forEach(function (answer, index) {
            const label = document.createElement("label");
            const input = document.createElement("input");
            const text = document.createElement("span");

            label.className = "reponse";
            input.type = "radio";
            input.name = "reponse";
            input.value = index;
            input.required = true;
            text.textContent = answer;
            label.append(input, text);
            answerList.appendChild(label);
        });

        showScreen("quiz");
        timerId = window.setInterval(function () {
            secondsLeft = Math.max(0, secondsLeft - 1);
            timerLabel.textContent = secondsLeft;
            if (secondsLeft === 0) {
                finishQuestion(null);
            } else if (secondsLeft <= 5) {
                playTone(760, 0.06);
            }
        }, 1000);
    }

    function finishQuestion(answerIndex) {
        if (questionLocked) {
            return;
        }

        questionLocked = true;
        window.clearInterval(timerId);
        nextButton.disabled = true;

        if (answerIndex !== null) {
            playValidationSound();
        }

        if (answerIndex !== null &&
            Number(answerIndex) === questions[questionNumber].correct) {
            score += pointsPerQuestion[level];
        } else {
            playFailureSound();
        }
        document.getElementById("currentScore").textContent = score;

        questionNumber++;
        if (questionNumber < questions.length) {
            startQuestion();
            return;
        }

        showResult();
    }

    function showResult() {
        saveResult();
        document.getElementById("resultName").textContent = player;
        const maximumScore = questions.length * pointsPerQuestion[level];
        document.getElementById("finalScore").textContent =
            score + " / " + maximumScore + " points";
        document.getElementById("resultLevel").textContent = levelNames[level];

        const feedback = document.getElementById("resultFeedback");
        if (score === maximumScore) {
            feedback.textContent = "Excellent ! Tu as répondu correctement à toutes les questions !";
        } else if (score >= maximumScore / 2) {
            feedback.textContent = "Très bien ! Continue tes efforts !";
        } else {
            feedback.textContent = "Ne te décourage pas ! Tu peux faire mieux !";
        }

        showScreen("result");
    }

    startForm.addEventListener("submit", function (event) {
        event.preventDefault();
        player = nameInput.value.trim();

        if (player.length === 0 || Array.from(player).length > 30) {
            showNotice("Saisis un prénom de 1 à 30 caractères.");
            return;
        }

        nameInput.value = player;
        document.getElementById("welcomePlayer").textContent =
            "Bienvenue " + player + " ! Choisis le niveau que tu souhaites relever.";
        showScreen("levels");
    });

    document.querySelectorAll("[data-level]").forEach(function (button) {
        button.addEventListener("click", function () {
            level = button.dataset.level;
            if (!Array.isArray(quizQuestions[level])) {
                showNotice("Les questions de ce niveau sont introuvables.");
                return;
            }

            questions = shuffle(quizQuestions[level].slice());
            questionNumber = 0;
            score = 0;
            const soundAvailable = initializeAudio();
            startQuestion();
            if (!soundAvailable) {
                showNotice("Le son n’est pas disponible dans ce navigateur.");
            }
        });
    });

    questionForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const selected = answerList.querySelector('input[name="reponse"]:checked');
        if (selected) {
            finishQuestion(selected.value);
        }
    });

    document.querySelectorAll("[data-action]").forEach(function (button) {
        button.addEventListener("click", function () {
            const action = button.dataset.action;
            window.clearInterval(timerId);

            if (action === "home") {
                showScreen("home");
            } else if (action === "levels") {
                showScreen("levels");
            } else if (action === "leaderboard") {
                renderLeaderboard();
                showScreen("leaderboard");
            } else if (action === "replay") {
                showScreen("levels");
            }
        });
    });

});
