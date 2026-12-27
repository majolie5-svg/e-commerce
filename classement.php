<?php
session_start();

$fichier = __DIR__ . '/classement.json';

$classement = [];

if (file_exists($fichier)) {

    $contenu = file_get_contents($fichier);

    $donnees = json_decode($contenu, true);

    if (is_array($donnees)) {
        $classement = $donnees;
    }
}

usort($classement, function ($a, $b) {

    return $b['score'] <=> $a['score'];

});

$top5 = array_slice($classement, 0, 5);

?>

<!DOCTYPE html>
<html lang="fr">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Classement - Quiz Aventure</title>

    <link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="container classement">

    <h1>🏆 CLASSEMENT</h1>

    <p class="description">
        Découvrez les cinq meilleurs joueurs !
    </p>

    <?php if (count($top5) > 0): ?>

        <table>

            <thead>

                <tr>
                    <th>Position</th>
                    <th>Joueur</th>
                    <th>Score</th>
                    <th>Niveau</th>
                </tr>

            </thead>

            <tbody>

                <?php foreach ($top5 as $index => $joueur): ?>

                    <tr>

                        <td>
                            <?= $index + 1 ?>
                            <?php
                            if ($index === 0) echo ' 🥇';
                            elseif ($index === 1) echo ' 🥈';
                            elseif ($index === 2) echo ' 🥉';
                            ?>
                        </td>

                        <td>
                            <?= htmlspecialchars($joueur['prenom']) ?>
                        </td>

                        <td>
                            <?= (int)$joueur['score'] ?>/20
                        </td>

                        <td>
                            <?= htmlspecialchars(ucfirst($joueur['niveau'])) ?>
                        </td>

                    </tr>

                <?php endforeach; ?>

            </tbody>

        </table>

    <?php else: ?>

        <p>
            Aucun joueur pour le moment.
            Sois le premier à participer !
        </p>

    <?php endif; ?>

    <a href="index.php" class="bouton">
        Retour à l'accueil
    </a>

</div>

</body>
</html>