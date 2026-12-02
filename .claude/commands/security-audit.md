---
description: Lance un audit de sécurité complet (recon → attaques → validation indépendante → remédiation → rapport) dans le périmètre de security/scope.yml.
argument-hint: "[environnement optionnel, ex: staging]"
---

Tu lances un **audit de sécurité** sur ce repo en suivant un pipeline en
8 phases. Tu délègues aux agents via l'outil `Task`. Tu ne confirmes jamais
une faille sans validation indépendante.

Référentiels : **OWASP Top 10**, **OWASP WSTG**, **OWASP API Security Top 10**,
**OWASP MASVS/MASTG** (mobile), **CVSS 4.0** et **CWE**.

## Phase 1 — Préparation (point de contrôle)

Tu tiens le rôle de **security-orchestrator** (planifies, distribues, agrèges ;
tu n'attaques pas toi-même). Sur un gros projet, tu peux déléguer la
planification à l'agent **security-orchestrator** via `Task`.

- Lis `security/scope.yml`. S'il est **absent, vide ou illisible → ARRÊTE ici**
  et explique comment le remplir. Ne devine jamais le périmètre.
- Lis `security/policies/authorization.md` et `test-safety.md`.
- Inventorie les technologies et les cibles `authorized: true`.
- Lance `scripts/security-preflight.ps1` (ou l'équivalent) pour savoir quels
  outils sont disponibles.
- Cible retenue : `$ARGUMENTS` si fourni, sinon le premier environnement autorisé.

## Phase 2 — Reconnaissance

Délègue à **security-recon** (en parallèle d'une relecture de code). Sortie →
`security/findings/recon-*.json`.

## Phase 3 — Analyse statique (SAST)

Lance `scripts/security-scan.ps1 -RepoPath .` → Semgrep + gitleaks + audit des
dépendances. Si un build mobile est présent (`mobile.build_path`), ajoute MobSF.
Sortie → `security/findings/sast-*.json`.

## Phase 4 — Attaques contrôlées

Seulement si `permissions.active_testing: true`.
- Délègue à **web-api-attacker** (web/API).
- Délègue à **mobile-attacker** si `mobile.build_path` non vide (sinon il reste
  dormant).
Respecte `limits`. Findings → `security/findings/*.json`, statut `candidate`.

## Phase 5 — Validation indépendante

Pour chaque finding `medium`+, délègue à **exploit-validator**. Statut final :
`confirmed` / `needs-more` / `false-positive` / `not-reproducible`.
**Aucune** faille n'est « confirmée » sans preuve reproductible.

## Phase 6 — Remédiation

Pour les findings `confirmed`, délègue à **security-remediation** : correctif sur
branche `security/fix-<id>`, test de sécurité (échoue avant, passe après).

## Phase 7 — Re-test

Rejoue les scénarios qui avaient détecté les failles : disparition confirmée +
absence de régression.

## Phase 8 — Rapport

Lance `scripts/security-report.py --findings security/findings --out
security/reports/rapport-<date>.html`. Présente la synthèse (compteurs par
criticité) et le chemin du rapport.

---

**Garde-fous permanents** : rien hors `scope.yml` ; aucun test destructif ;
pas de prod sans les 3 conditions de `authorization.md` ; Strix seulement si
`tools.strix_enabled: true` ; aucun secret recopié en clair.
