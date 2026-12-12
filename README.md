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
