# bebouse42.github.io
site ou je découvre la programation

## Ajouter des jeux

Le bouton « Ajouter un jeu » ouvre l’éditeur GitHub du fichier `jeux-vedette/jeux.json`.
Il faut être connecté à GitHub et avoir les droits d’écriture sur le dépôt pour enregistrer des modifications.

Ajoute chaque jeu dans le tableau `jeux` avec un titre. La description, l’image et l’adresse HTTPS sont facultatives :

```json
{
  "jeux": [
    {
      "titre": "Nom du jeu",
      "description": "Une courte présentation.",
      "image": "https://exemple.com/illustration.jpg",
      "alt": "Description courte de l’image",
      "url": "https://exemple.com"
    }
  ]
}
```

Le champ `image` est facultatif. S’il est renseigné, utilise une adresse HTTPS ou place
l’image dans le dépôt puis indique son chemin, par exemple `images/nom-du-jeu.jpg`.

## Activer l’envoi des questions AI humaine

La page GitHub Pages ne peut pas envoyer un e-mail directement. Le fichier
`ai-humaine/Code.gs` contient le script Google Apps Script qui envoie les questions
à `auxence.bastin@gmail.com`.

1. Ouvre [script.google.com](https://script.google.com/) et crée un projet.
2. Remplace le contenu de `Code.gs` par le contenu du fichier `ai-humaine/Code.gs` de ce dépôt.
3. Choisis **Déployer > Nouveau déploiement > Application Web**.
4. Choisis **Exécuter en tant que : Moi** et **Qui a accès : Tout le monde**, puis autorise l’envoi d’e-mails.
5. Copie l’URL de l’application Web qui se termine par `/exec`.
6. Dans `ai-humaine/index.html`, remplace `COLLER_ICI_URL_WEB_APP_GOOGLE_APPS_SCRIPT` dans `URL_ENVOI` par cette URL et publie le changement.

Après configuration, l’envoi s’effectue en arrière-plan et la question s’affiche dans la conversation. Le formulaire comprend aussi un champ anti-robot vérifié par le script.
