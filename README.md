# ALTY BEAUTY — Site vitrine premium

Site vitrine statique, responsive et en français pour **ALTY BEAUTY**, salon de coiffure à **T-Golf, Bamako**.

## Démarrer

- Ouvrez `index.html` dans Chrome, Edge ou Firefox : aucune installation nécessaire.
- Pour travailler avec VS Code, utilisez l’extension *Live Server* ou lancez `python -m http.server 8080` dans ce dossier, puis ouvrez `http://localhost:8080`.
- Hébergement : envoyez tout le dossier sur un hébergement statique (Hostinger, Netlify, Cloudflare Pages, GitHub Pages, etc.). La racine du site doit contenir `index.html`.

## Configuration avant publication — indispensable

Dans `js/config.js`, ajoutez :

1. `whatsapp` : numéro officiel **validé par ALTY BEAUTY** au format international sans `+` ni espace, comme `2237XXXXXXXX` (exemple de format uniquement).
2. `telephone` : numéro public (si différent).
3. `instagram`, `facebook`, `tiktok` : liens officiels en `https://`.
4. `mapsUrl` : adresse Google Maps exacte, pas seulement le secteur T-Golf.

Puis dans `index.html` :

- Remplacez les **photographies d'illustration** par de **vraies photos du salon**, avec autorisation pour publier les personnes photographiées. Les photos actuelles sont distantes et nécessitent Internet ; elles ne représentent pas ALTY BEAUTY.
- Remplacez les **deux témoignages démo** par de **vrais avis validés**. Aucun faux avis ou fausse note n’est présenté comme réel.
- Confirmez les **services réellement proposés**, les prestations événementielles et les textes descriptifs avec le salon.
- Ajoutez le **point GPS exact**, les indications d'accès, les horaires d'ouverture, les éventuels tarifs et le numéro.
- Corrigez les textes de FAQ selon la politique réelle du salon.
- Pour partager sur les réseaux, `og:image` doit être une URL complète en HTTPS sur le domaine définitif (le visuel SVG local sert de référence visuelle).

## Comment fonctionne le formulaire

- Un formulaire crée un message WhatsApp contenant nom, téléphone, prestation, date, créneau et précision. **Il ne bloque aucun créneau et n'enregistre aucune donnée.**
- Tant que le vrai numéro du salon n'est pas configuré, un aperçu du message et un bouton **Copier** sont proposés ; rien n'est envoyé à une adresse fictive.
- Une fois le vrai numéro saisi, le bouton ouvre WhatsApp avec le message préparé. Le rendez-vous doit toujours être **confirmé par le salon**.

## Fichiers

```text
index.html           SEO, sections et structure HTML
css/style.css        design, animations et responsive
js/config.js         coordonnées et réseaux officiels
js/app.js            navigation, galerie, FAQ, formulaire
assets/favicon.svg   favicon
assets/social-preview.svg  visuel de partage de référence
```

## Détails techniques

Sans framework, zéro dépendance JavaScript, adapté au mobile et compatible avec un hébergement simple. Polices Google Fonts facultatives avec alternatives locales ; images Unsplash de démonstration à remplacer. Effets désactivés si l'utilisateur demande moins d'animation. Navigation au clavier, `aria`, support des dialogues natifs, chargement différé des images, SEO basique et balisage Schema.org.

© 2026 ALTY BEAUTY — Maquette éditoriale, données commerciales à valider avant mise en ligne.