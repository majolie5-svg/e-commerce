<?php
session_start();

if (empty($_SESSION['prenom'])) {
    header('Location: index.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $niveau = $_POST['niveau'] ?? '';

    $niveaux = ['facile', 'moyen', 'difficile'];

    if (in_array($niveau, $niveaux, true)) {

        $_SESSION['niveau'] = $niveau;

        unset(
            $_SESSION['questions'],
            $_SESSION['numero'],
            $_SESSION['score'],
            $_SESSION['debut_question'],
            $_SESSION['partie_terminee'],
            $_SESSION['resultat_enregistre']
        );

        header('Location: quiz.php');
        exit;
    }
}
?>

<!DOCTYPE html>
<html lang="fr">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Choix du niveau</title>

    <link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="container">

    <h1>CHOISIS TON NIVEAU</h1>

    <p>
        Bienvenue <?= htmlspecialchars($_SESSION['prenom']) ?> !
    </p>

    <p class="description">
        Quel niveau souhaites-tu relever ?
    </p>

    <form method="POST" class="niveaux">

        <button
            type="submit"
            name="niveau"
            value="facile"
            class="niveau facile"
        >
            🟢 FACILE
            <small>Pour commencer tranquillement</small>
        </button>

        <button
            type="submit"
            name="niveau"
            value="moyen"
            class="niveau moyen"
        >
            🟠 MOYEN
            <small>Pour tester tes connaissances</small>
        </button>

        <button
            type="submit"
            name="niveau"
            value="difficile"
            class="niveau difficile"
        >
            🔴 DIFFICILE
            <small>Pour les vrais experts</small>
        </button>

    </form>

    <a href="index.php" class="lien">
        Retour à l'accueil
    </a>

</div>

</body>
</html>