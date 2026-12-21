# PIEGES — Agenda Cours

## À retenir
- [2026-12-21] Séances : le classeur valable est celui du dossier Drive principal, jamais ceux de « Archives » — Faire plutôt : `Code.gs` ne lit que le dossier principal (identifiant hors dépôt, dans `DOSSIER_SEANCES`).
- [2026-12-21] À chaque version, incrémenter ensemble `VERSION` (index.html), `version.json` et `CACHE` (sw.js).
- [2026-12-21] Une séance SORTIE n'est pas un cours — Faire plutôt : passer par `isSortie()` pour tout calcul de « prochain cours ».

## Pièges rencontrés
- [2026-12-21] Le service worker enregistrait les pages d'erreur (503) à la place de l'appli : ne mettre en cache que les réponses `ok`.
- [2026-12-21] Le cache Google Agenda supprimait les semaines les plus anciennes, donc la semaine en cours : purge selon la date de chargement.
