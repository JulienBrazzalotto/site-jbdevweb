# Politique de sûreté des tests

> Lue par les agents offensifs et le validateur. Objectif : auditer sans
> casser, sans fuiter, sans déborder.

## Nature des garde-fous

Ces règles sont appliquées **par consigne** (prompt) aux agents, pas par un bac à
sable technique : les agents offensifs gardent `Bash`. La sûreté repose donc sur
le respect de ces règles **et** sur des défauts conservateurs dans `scope.yml`
(tests actifs/destructifs/prod désactivés). N'audite que **tes** applications.

## Interdits absolus

- **Aucun test destructif** : pas de suppression/altération de données, pas de
  modification d'état irréversible, pas de spam de création d'objets.
- **Aucun déni de service** : pas de flood, pas de test de charge, pas de
  fuzzing agressif qui met le service à genoux.
- **Aucune évasion de détection** à but malveillant.
- **Aucune exfiltration réelle** de données personnelles : on prouve l'accès,
  on ne siphonne pas la base.

## Débit et stabilité

- Respecter `limits.max_requests_per_second` et `limits.max_parallel_scans`.
- Si `limits.stop_on_service_instability: true` et que la cible montre des
  signes d'instabilité (erreurs 5xx en série, latence qui explose) :
  **arrêter immédiatement** et le consigner.

## Secrets et preuves

- Un secret découvert (clé, token, mot de passe) est signalé par son
  **emplacement** (fichier:ligne, nom de variable), **jamais** par sa valeur en
  clair. Dans les findings/rapports, la valeur est remplacée par `[redacted]`.
- Les preuves (captures, réponses HTTP) sont stockées dans `security/evidence/`
  et expurgées de toute donnée personnelle réelle.

## Remédiation

- Les correctifs se font sur une **branche dédiée** (`security/fix-<id>`),
  jamais sur `main` directement.
- Un re-test confirme la disparition de la faille **et** l'absence de
  régression fonctionnelle avant de clôturer.
