# Book Organizer project


## Description

Ce projet permet d'organiser une liste de livres en JavaScript.
Il filtre les livres selon leur année de publication puis les trie par ordre chronologique.

Ce projet a été réalisé dans le cadre d’un exercice visant à pratiquer :
- les tableaux d’objets
- les fonctions de rappel (callbacks)
- les méthodes `filter()` et `sort()`

---

## Fonctionnalités

- Stockage des livres dans un tableau d’objets
- Filtrage des livres publiés avant ou en 1950
- Tri des livres par année de publication (ordre croissant)

---


## Exemples 

Après l’exécution du script avec Node.js, le programme affiche les résultats suivants dans la console.

- **Livres filtrés (≤ 1950)**

```js
[
  { title: "Le Petit Prince", authorName: "Antoine de Saint-Exupéry", releaseYear: 1943 },
  { title: "1984", authorName: "George Orwell", releaseYear: 1949 },
  { title: "L'Étranger", authorName: "Albert Camus", releaseYear: 1942 },
  { title: "The Great Gatsby", authorName: "F. Scott Fitzgerald", releaseYear: 1925 }
]
```

- **Livres triés par année (ordre croissant)**

```js
[
  { title: "The Great Gatsby", authorName: "F. Scott Fitzgerald", releaseYear: 1925 },
  { title: "L'Étranger", authorName: "Albert Camus", releaseYear: 1942 },
  { title: "Le Petit Prince", authorName: "Antoine de Saint-Exupéry", releaseYear: 1943 },
  { title: "1984", authorName: "George Orwell", releaseYear: 1949 }
]

```


---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

## Structure d’un livre

```js
{
  title: "Book title",
  authorName: "Author name",
  releaseYear: 1950
}
```

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/book-organizer.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
  ```test
  cd book-organizer
  ```
  - Ou via Node.js :

    ```bash
    node script.js


---

## Compétences développées

- Comprendre les fonctions de comparaison
- Manipuler des tableaux d’objets
- Utiliser les fonctions d’ordre supérieur


---

## Auteur

Projet réalisé par **Idriss Enone** dans le cadre d’un apprentissage en JavaScript.

---