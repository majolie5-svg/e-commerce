<?php
session_start();

if (
    empty($_SESSION['prenom']) ||
    empty($_SESSION['niveau'])
) {
    header('Location: index.php');
    exit;
}

$niveaux = ['facile', 'moyen', 'difficile'];

$niveau = $_SESSION['niveau'];

if (!in_array($niveau, $niveaux, true)) {
    header('Location: niveau.php');
    exit;
}

$fichier = __DIR__ . '/questions/' . $niveau . '.php';

if (!is_file($fichier)) {
    die("Fichier de questions introuvable.");
}

/* Initialisation de la partie */

if (!isset($_SESSION['questions'])) {

    $questions = require $fichier;

    if (!is_array($questions) || count($questions) === 0) {
        die("Aucune question disponible.");
    }

    shuffle($questions);

    $_SESSION['questions'] = $questions;
    $_SESSION['numero'] = 0;
    $_SESSION['score'] = 0;
    $_SESSION['debut_question'] = time();
    $_SESSION['partie_terminee'] = false;
}

/* Vérification du nombre de questions */

$total = count($_SESSION['questions']);

$numero = $_SESSION['numero'];

if ($numero >= $total) {
    header('Location: resultat.php');
    exit;
}

/* Traitement de la réponse */

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $temps_ecoule = time() - $_SESSION['debut_question'];

    $reponse = $_POST['reponse'] ?? null;

    $question = $_SESSION['questions'][$numero];

    if (
        $temps_ecoule <= 20 &&
        isset($reponse) &&
        filter_var($reponse, FILTER_VALIDATE_INT) !== false &&
        (int)$reponse === (int)$question['correcte']
    ) {
        $_SESSION['score']++;
    }

    $_SESSION['numero']++;

    $_SESSION['debut_question'] = time();

    if ($_SESSION['numero'] >= $total) {
        header('Location: resultat.php');
        exit;
    }

    header('Location: quiz.php');
    exit;
}

/* Question actuelle */

$question = $_SESSION['questions'][$numero];

$temps_restant = 20 - (time() - $_SESSION['debut_question']);

if ($temps_restant <= 0) {
    $temps_restant = 0;
}

?>

<!DOCTYPE html>
<html lang="fr">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Quiz Aventure - Question</title>

    <link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="container quiz-container">

    <h1>QUIZ AVENTURE</h1>

    <div class="informations">

        <span>
            Joueur : <?= htmlspecialchars($_SESSION['prenom']) ?>
        </span>

        <span>
            Niveau : <?= htmlspecialchars(ucfirst($niveau)) ?>
        </span>

    </div>

    <div class="progression">

        Question <?= $numero + 1 ?> sur <?= $total ?>

    </div>

    <div class="timer">

        Temps restant :
        <span id="timer"><?= $temps_restant ?></span> secondes

    </div>

    <div class="question-box">

        <p class="theme">
            <?= htmlspecialchars($question['theme']) ?>
        </p>

        <h2>
            <?= htmlspecialchars($question['question']) ?>
        </h2>

        <form method="POST" id="formQuiz">

            <?php foreach ($question['reponses'] as $indice => $reponse): ?>

                <label class="reponse">

                    <input
                        type="radio"
                        name="reponse"
                        value="<?= $indice ?>"
                        required
                    >

                    <span>
                        <?= htmlspecialchars($reponse) ?>
                    </span>

                </label>

            <?php endforeach; ?>

            <button type="submit" id="btnSuivant">
                VALIDER LA RÉPONSE
            </button>

        </form>

    </div>

</div>
<script src="js/script.js"></script>

</body>
</html>