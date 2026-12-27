<?php
session_start();

if (
    empty($_SESSION['prenom']) ||
    !isset($_SESSION['score']) ||
    empty($_SESSION['niveau'])
) {
    header('Location: index.php');
    exit;
}

$prenom = $_SESSION['prenom'];
$score = (int)$_SESSION['score'];
$niveau = $_SESSION['niveau'];

$total = count($_SESSION['questions']);

/* Enregistrement du classement une seule fois */

if (empty($_SESSION['resultat_enregistre'])) {

    $fichier = __DIR__ . '/classement.json';

    $handle = fopen($fichier, 'c+');

    if ($handle === false) {
        die("Impossible d'ouvrir le fichier du classement.");
    }

    flock($handle, LOCK_EX);

    $contenu = stream_get_contents($handle);

    $classement = json_decode($contenu, true);

    if (!is_array($classement)) {
        $classement = [];
    }

    $nom_normalise = mb_strtolower(trim($prenom), 'UTF-8');

    $joueur_trouve = false;

    foreach ($classement as &$joueur) {

        if (
            mb_strtolower(trim($joueur['prenom']), 'UTF-8')
            === $nom_normalise
        ) {

            $joueur_trouve = true;

            if ($score > $joueur['score']) {

                $joueur['score'] = $score;
                $joueur['niveau'] = $niveau;
                $joueur['date'] = date('Y-m-d H:i:s');

            }

            break;
        }
    }

    unset($joueur);

    if (!$joueur_trouve) {

        $classement[] = [
            'prenom' => $prenom,
            'score' => $score,
            'niveau' => $niveau,
            'date' => date('Y-m-d H:i:s')
        ];

    }

    usort($classement, function ($a, $b) {

        return $b['score'] <=> $a['score'];

    });

    ftruncate($handle, 0);

    rewind($handle);

    fwrite(
        $handle,
        json_encode(
            $classement,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
        )
    );

    fflush($handle);

    flock($handle, LOCK_UN);

    fclose($handle);

    $_SESSION['resultat_enregistre'] = true;
}

?>

<!DOCTYPE html>
<html lang="fr">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Résultat - Quiz Aventure</title>

    <link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="container resultat">

    <h1>🏆 FIN DU QUIZ !</h1>

    <h2>
        Bravo <?= htmlspecialchars($prenom) ?> !
    </h2>

    <div class="score">

        <?= $score ?> / <?= $total ?>

    </div>

    <p>
        Ton niveau :
        <strong><?= htmlspecialchars(ucfirst($niveau)) ?></strong>
    </p>

    <?php if ($score === $total): ?>

        <h3>🌟 Excellent ! Tu as répondu correctement à toutes les questions !</h3>

    <?php elseif ($score >= $total / 2): ?>

        <h3>👏 Très bien ! Continue tes efforts !</h3>

    <?php else: ?>

        <h3>💪 Ne te décourage pas ! Tu peux faire mieux !</h3>

    <?php endif; ?>

    <a href="niveau.php" class="bouton">
        Rejouer
    </a>

    <a href="classement.php" class="bouton secondaire">
        Voir le classement
    </a>

    <a href="index.php" class="lien">
        Retour à l'accueil
    </a>

</div>

</body>
</html>