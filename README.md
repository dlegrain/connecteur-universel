# Le connecteur universel — vos fichiers, branchés dans Claude

Un connecteur (un « serveur MCP ») qui permet à Claude de répondre **à partir de vos propres fichiers** : une
liste de fournisseurs, une procédure, une FAQ, un tableau de stocks. Claude cherche dedans, lit, filtre, calcule,
et cite le fichier et la ligne d'où vient chaque information.

Pas de base de données, pas de clé, rien à installer : vos informations sont de simples fichiers posés dans le
dossier `donnees`. Vous les remplacez par les vôtres, Netlify met le connecteur en ligne, et Claude l'interroge.

Les fichiers fournis sont un **exemple fictif** (Exemplia SA, une société inventée) : remplacez-les.

## Ce qu'il vous faut

- un compte **GitHub** (gratuit) ;
- un compte **Netlify** (gratuit), créé avec votre compte GitHub (« Sign up with GitHub ») ;
- **Claude** (Pro ou plus) ;
- un navigateur. Aucun logiciel à installer, aucun terminal.

## Les formats acceptés

| Format | Pour quoi | Ce que Claude en fait |
| --- | --- | --- |
| `.md` (Markdown) | procédures, fiches, FAQ, notes | cherche, lit une section précise (les titres `#`, `##` découpent le document) |
| `.txt` | un texte simple | cherche, lit |
| `.csv` | un tableau (séparateur `;` ou `,`) | cherche, filtre, trie, compte, additionne, fait des moyennes |
| `.xlsx` (Excel) | un classeur | chaque feuille devient un tableau, comme un CSV |
| `.json` | des données structurées | une liste d'objets devient un tableau ; sinon, lu comme un document |

**Pour Excel, un fichier « fait pour une machine »** : une seule ligne d'en-têtes en haut, **une ligne = un
enregistrement** (un fournisseur, un article, une commande), pas de titre au-dessus, pas de cellules fusionnées,
pas de lignes de total ou de sous-total, un seul tableau par feuille. Un fichier mis en page pour l'œil fonctionne
quand même, mais le connecteur prévient Claude qu'il risque d'être mal compris (et vous le voyez sur la page
d'accueil).

Les nombres à la belge (`1 234,50`), les pourcentages et les dates `15/03/2026` sont compris. Un CSV enregistré par
Excel en « CSV (séparateur : point-virgule) » est relu correctement, accents compris. Maximum 5 Mo par fichier.

## Mettre votre connecteur en ligne, en 6 étapes

### 1. Faire votre copie du modèle

Sur la page GitHub du modèle, cliquez sur le bouton vert **Use this template**, puis **Create a new repository**.
Donnez-lui un nom (par exemple `connecteur-achats`). Choisissez **Private** : vos fichiers ne seront visibles
que par vous sur GitHub. Cliquez sur **Create repository**.

### 2. Remplacer les fichiers d'exemple par les vôtres

Dans votre nouveau dépôt, ouvrez le dossier `donnees`.

- **Ajouter vos fichiers** : bouton **Add file** › **Upload files**, glissez-déposez vos fichiers, puis
  **Commit changes**.
- **Supprimer un fichier d'exemple** : cliquez dessus, menu **…** en haut à droite › **Delete file**, puis
  **Commit changes**.
- **Modifier un fichier** : cliquez dessus, puis sur le crayon, modifiez, **Commit changes**.

Ouvrez ensuite `connecteur.md` (à la racine) et modifiez le **nom**, la **description** et, si vous le voulez, les
règles de réponse. Les règles par défaut sont déjà bonnes : citer la source, ne rien inventer, dire quand
l'information manque, calculer avec l'outil plutôt que de tête.

### 3. Le mettre en ligne avec Netlify

Sur [app.netlify.com](https://app.netlify.com) : **Add new project** › **Import an existing project** ›
**GitHub**. Autorisez Netlify à voir votre dépôt si on vous le demande, choisissez-le, puis cliquez sur
**Deploy**. Tous les réglages sont déjà dans le fichier `netlify.toml` : il n'y a rien à remplir.

Après une ou deux minutes, Netlify affiche l'adresse de votre site, du type `https://nom-au-hasard.netlify.app`.
Vous pouvez la changer dans **Project configuration** › **Change project name**.

### 4. Copier l'adresse du connecteur

Ouvrez votre site : la page d'accueil affiche l'adresse du connecteur, `https://<votre-nom>.netlify.app/mcp`,
avec un bouton **Copier**, et la liste des fichiers que le connecteur a bien lus.

### 5. L'ajouter dans Claude

Dans Claude : **Paramètres** (ou **Personnaliser**, selon la version) › **Connecteurs** › **Ajouter un connecteur personnalisé**. Donnez un nom, collez
l'adresse (avec `/mcp` à la fin), validez : il n'y a pas de connexion à fournir. Dans une conversation, bouton
**+** en bas à gauche › **Connecteurs** : vérifiez que le vôtre est activé.

### 6. L'essayer avec trois questions

1. « Que contient mon connecteur ? Fais-moi un résumé de chaque fichier. »
2. Un calcul sur un tableau : « Quel est le total des achats 2025 par catégorie de fournisseurs ? »
3. Une règle dans un document : « À partir de quel montant faut-il trois devis, et qui valide ? Cite ta source. »

Posez aussi une question dont la réponse n'est **pas** dans vos fichiers : Claude doit vous dire qu'il ne la
trouve pas, au lieu d'inventer.

**Mettre à jour plus tard** : changez un fichier dans `donnees` sur GitHub. Netlify republie tout seul en une
minute environ. Rien à refaire dans Claude.

> **Raccourci (facultatif)** : le bouton ci-dessous fait les étapes 1 et 3 d'un coup (il crée votre copie sur
> GitHub et la met en ligne sur Netlify). Il faut ensuite remplacer les fichiers comme à l'étape 2.
>
> [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/dlegrain/connecteur-universel)

## Attention : le connecteur est public pour qui connaît son adresse

Il n'est pas indexé par Google (c'est réglé), et votre dépôt GitHub peut être privé, mais **toute personne qui
connaît l'adresse `/mcp` peut interroger le connecteur**. N'y mettez donc pas d'informations confidentielles :
données personnelles, prix négociés, contrats, salaires. Il n'existe pas aujourd'hui de protection « sans code »
compatible avec Claude (un mot de passe Netlify bloquerait aussi Claude) : protéger l'accès est l'étape suivante,
avec une connexion par compte.

## Faire préparer ses fichiers par Claude

Vos fichiers n'ont pas besoin d'être parfaits, mais un fichier propre donne de bien meilleures réponses. Claude
peut faire le ménage pour vous. Joignez le fichier à une conversation et utilisez par exemple :

**Un Excel en CSV propre**

```
Voici un fichier Excel. Transforme-le en un CSV prêt à être lu par une machine :
- une seule ligne d'en-têtes, en minuscules, sans accents ni espaces (par exemple delai_jours) ;
- une ligne par [fournisseur / article / commande], sans ligne de titre, de total ni de sous-total ;
- séparateur point-virgule, nombres avec une virgule décimale, dates au format JJ/MM/AAAA ;
- pas de cellule fusionnée : répète la valeur sur chaque ligne concernée.
Dis-moi ce que tu as retiré ou corrigé, puis donne-moi le fichier à télécharger.
```

**Une procédure (Word ou PDF) en Markdown**

```
Voici notre procédure. Réécris-la en Markdown, sans rien inventer ni résumer :
- en tête du fichier, ces trois lignes : --- puis description: [une phrase qui dit ce que contient le document] puis --- ;
- un titre # pour le document, des titres ## pour chaque partie, ### pour les sous-parties ;
- garde les chiffres, les seuils, les noms de fonctions et les délais exactement comme dans l'original ;
- les tableaux en tableaux Markdown.
Donne-moi le fichier .md à télécharger.
```

Puis déposez le fichier obtenu dans `donnees` (étape 2).

## Si quelque chose ne marche pas

- **La page d'accueil dit que le connecteur ne répond pas** : sur Netlify, onglet **Deploys**, ouvrez le dernier
  déploiement et lisez le journal. Un déploiement en cours prend une à deux minutes.
- **Un fichier n'apparaît pas** : vérifiez qu'il est bien dans le dossier `donnees` et que son extension fait partie
  des formats acceptés. La page d'accueil liste aussi les fichiers « non lus » et la raison.
- **Claude n'utilise pas le connecteur** : vérifiez qu'il est activé dans la conversation (bouton **+** ›
  **Connecteurs**), ou demandez-le explicitement : « Utilise mon connecteur pour… ».
- **Les chiffres semblent faux** : regardez sur la page d'accueil si le tableau porte un avertissement (sous-totaux,
  en-têtes en double…), et nettoyez le fichier (voir la section précédente).

## Aller plus loin

Quand les fichiers ne suffisent plus (des données qui changent tous les jours, plusieurs utilisateurs qui écrivent,
un accès à protéger), l'étape suivante est une vraie base de données, par exemple Supabase.

## Pour les curieux : comment c'est fait

- `netlify/functions/mcp.mts` : l'adresse `/mcp` (protocole MCP « Streamable HTTP », sans session, lecture seule).
- `src/tools/` : les quatre outils. `sommaire` (la liste des fichiers), `chercher` (requete, fichier, nombre),
  `lire` (fichier, section, depuis_ligne, nombre_lignes), `filtrer_tableau` (fichier, filtres, colonnes, tri,
  limite, agregats, grouper_par).
- `src/lib/` : lecture des CSV, du Markdown, du JSON et des feuilles Excel, recherche, calculs.
- `scripts/generer-contenu.mjs` : lancé par Netlify à chaque déploiement. Il relit `connecteur.md` et tout le
  dossier `donnees` (Excel compris) et les embarque dans le connecteur. Ajouter un fichier ne demande aucun code.
- Sur un ordinateur : `npm install`, `npm run dev` (http://localhost:4720), puis
  `node scripts/test-mcp.mjs http://localhost:4720/mcp` (tests réels avec le client MCP officiel).

---

Conçu par **Diederick Legrain** · [AI Shift](https://ai-shift.be) — conseil et formation en intelligence
artificielle pour les organisations.
