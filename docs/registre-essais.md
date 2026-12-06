# Registre des essais — connecteur universel

## 2026-12-06 — Tests fonctionnels du connecteur (avant formation du 7/12)

- **Question** : les quatre outils (sommaire, chercher, lire, filtrer_tableau) rendent-ils des réponses justes sur
  le jeu d'exemple, et un fichier ajouté dans `donnees/` est-il pris sans toucher au code ?
- **Jeu** : `scripts/test-cas.mjs` (24 cas) + `scripts/test-ajouts.mjs` (ajout d'un .md, d'un CSV Windows-1252 et
  d'un .xlsx mal structuré, rebuild, retrait), version du 06/12/2026. Valeurs attendues recalculées en Python.
- **Variante** : premier commit du dépôt ; SDK MCP 1.32.2 ; SheetJS 0.20.3 ; `netlify dev` local.
- **Méthode** : `node scripts/test-mcp.mjs http://localhost:4720/mcp` (client MCP officiel, aucun LLM).
- **Résultat** : 46/46 vérifications. Fichier ajouté visible en ~0,8 s après rebuild sous `netlify dev`.
- **Coût** : 0 $ (aucun appel de modèle).
- **Non testé** : Claude réel branché sur le connecteur (aucun appel payant autorisé), déploiement Netlify réel.
  Ce qui rouvrirait la question : un premier déploiement, ou un retour de participant.
- **Relevés bruts** : `~/essais/connecteur-universel/2026-12-06-tests-mcp/`.
