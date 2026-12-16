# ALTY BEAUTY — Site vitrine rouge premium

Salon de coiffure et maquillage à T-Golf, Bamako. Prestations : tresses, coiffure femme, maquillage, coiffure et makeup de mariée, fêtes et cérémonies.

## Voir le site en local

Dans VS Code, ouvrir `index.html` avec **Live Server**. Pas besoin de Python, Docker, base de données ou installation npm.

## Mettre à jour le dossier local

```powershell
cd "$HOME\Desktop\altybeauty"
git switch feature/site-vitrine-premium
git pull --ff-only origin feature/site-vitrine-premium
```

## Photos véritables

Aucune photo fictive de cliente n'est utilisée. Les emplacements rouges (accueil, intérieur du salon et six cartes galerie) attendent les vraies photos **autorisées** d'ALTY BEAUTY.

Pour une carte galerie, placer une photo dans `assets/photos/`, puis remplacer son `<article class="gallery-item gallery-item--placeholder ...">…</article>` dans `index.html` par :

```html
<button class="gallery-item reveal" type="button"
        data-category="maquillage" data-caption="Maquillage ALTY BEAUTY">
  <img src="assets/photos/makeup.webp" alt="Maquillage réalisé par le salon" loading="lazy">
  <span class="gallery-item__label">MAQUILLAGE</span>
  <span class="gallery-item__plus" aria-hidden="true">↗</span>
</button>
```

Pour l'accueil, remplacer `<div class="hero-photo-placeholder">…</div>` par `<img src="assets/photos/hero.webp" alt="Réalisation ALTY BEAUTY" fetchpriority="high">`. Pour le salon, remplacer le bloc `story-photo-placeholder` par une image. Les boutons galerie avec image ouvrent la lightbox ; les espaces d'attente restent non cliquables.

## Avant publication

Renseigner le **vrai numéro WhatsApp** et les réseaux officiels dans `js/config.js`, l'adresse précise, les horaires et les tarifs si confirmés. Ne publier que des **vrais avis** autorisés. Le formulaire prépare une demande, **il ne réserve aucun créneau automatiquement**. Sans numéro validé, le message est simplement copiable.

Les filtres, le menu mobile et la FAQ restent interactifs, sans framework ni backend.
