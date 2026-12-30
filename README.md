# Portfolio de Mustapha Ourhalouch

Portfolio en français consacré au Big Data, à l’analyse de données, à la Business Intelligence et au développement. Le site utilise HTML, CSS et JavaScript. Les images, les icônes et les polices sont servies depuis le projet.

## Lancer la prévisualisation

Depuis la racine du dépôt, lancer le serveur fourni avec PHP (disponible via XAMPP sur ce poste).

```powershell
php -S 127.0.0.1:8080 -t .
```

Ouvrir [la prévisualisation locale](http://127.0.0.1:8080/). Le serveur écoute uniquement sur la machine locale. Pour arrêter un serveur lancé dans un terminal, utiliser Ctrl+C. La configuration Chrome de VS Code utilise également le port 8080.

Avec Python 3, la commande équivalente est `python -m http.server 8080 --bind 127.0.0.1`. Aucune installation npm ni compilation n’est nécessaire. La racine du projet contient directement les fichiers statiques compatibles avec Netlify.

## Modifier le contenu

| Élément | Emplacement et modification |
| --- | --- |
| Identité, disponibilité, formation et expériences | Modifier les textes dans `index.html`. Les marqueurs `id="accueil"`, `id="a-propos"`, `id="parcours"` et `id="contact"` repèrent les sections concernées. Un diplôme utilise un élément `details` et une expérience un bloc `.experience`. |
| Projets | Dupliquer un article `.project` dans `#projets`. Renseigner le titre, la description, les technologies, le libellé accessible du bouton et le texte détaillé dans `template.project-detail`. Le filtre utilise la valeur de `data-category`, identique au libellé du bouton de filtre. Le compteur est calculé au chargement. |
| Illustrations | Les six schémas SVG originaux se trouvent dans `assets/projects/`. Remplacer l’image de la carte pour mettre également à jour sa fiche détaillée. |
| Compétences | Modifier les listes dans `#competences`. Les logos locaux sont dans `assets/logos/`. HDFS, YARN et MapReduce utilisent le logo de leur projet parent Hadoop. SQL utilise le pictogramme de base de données. |
| Portrait et CV | `photo.jpg` est la photo source. Le portrait affiché utilise une version WebP optimisée, `assets/portrait.webp`. Le lien de téléchargement pointe vers `assets/CV_Mustapha_Ourhalouch.pdf`. La version précédente reste accessible dans l’historique Git. |
| Contacts | Modifier l’adresse affichée et son lien `mailto:` dans `#contact`. Mettre à jour le numéro WhatsApp au format international dans le lien direct et dans l’attribut `action` du formulaire. |
| Spécialités animées | Modifier la liste `specialties` dans `script.js` et le premier intitulé dans `#specialty` pour le rendu initial. |
| Apparence | Modifier les variables en tête de `style.css` pour les thèmes clair et sombre. Les règles adaptatives et le mode de mouvement réduit se trouvent en fin de fichier. |
| Navigation et référencement | Modifier le menu, les ancres, le titre et la description dans `index.html`. Le favicon MO se trouve dans `assets/favicon.svg`. |

## Fonctionnement du contact

Le formulaire valide le nom, l’adresse email et le message. Il prépare ensuite un brouillon à destination du numéro WhatsApp indiqué. Le visiteur confirme l’envoi dans WhatsApp. L’adresse email reste disponible avec un bouton de copie et un lien pour ouvrir une messagerie.

## Ressources graphiques

Les polices Space Grotesk, Inter et JetBrains Mono sont embarquées en WOFF2. Les logos proviennent de Devicon, Simple Icons et des projets Apache HBase, Apache Sqoop, Seaborn et ggplot2. Les avis de licence des paquets de polices et d’icônes sont conservés dans `assets/licenses/`. Les marques appartiennent à leurs titulaires.

## Vérifier une modification

Tester les ancres, les filtres, les six fiches de projet, la fermeture avec Échap, la chronologie, le menu mobile, le téléchargement du CV et les thèmes. Pour le formulaire, vérifier le brouillon avant de choisir de l’envoyer. Les points de contrôle responsive sont 320, 375, 390, 768, 1024, 1366, 1440 et 1920 pixels. La branche de travail locale est `redesign-portfolio`.
