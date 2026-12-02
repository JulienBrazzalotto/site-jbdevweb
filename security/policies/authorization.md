# Politique d'autorisation

> Ce document est lu par les agents **avant** toute action offensive. Il fixe
> ce qui a le droit d'être testé.

## Règle fondamentale

Les agents n'auditent **que des applications appartenant à Julien Brazzalotto**
(ou pour lesquelles une autorisation écrite existe et est jointe à ce repo).
Toute autre cible est **interdite**, sans exception.

## Checklist avant un audit actif

Un agent ne lance de tests **actifs** (`permissions.active_testing: true`) que si :

- [ ] La cible figure dans `scope.yml` avec `authorized: true`.
- [ ] C'est un environnement **local ou staging** — pas la production.
- [ ] `permissions.destructive_testing` est à `false`.
- [ ] Les limites de débit (`limits`) sont respectées.

## Production

Tester la production exige **tous** les points suivants :

1. `permissions.production_testing: true` dans `scope.yml`.
2. L'environnement `production` présent avec `authorized: true`.
3. Une **autorisation écrite** datée, déposée dans `security/policies/` (ex.
   `authorization-prod-YYYY-MM-DD.md`).

Sans ces trois éléments, **aucun** test n'est effectué contre la production,
même en lecture.

## Hors périmètre = arrêt

Si une cible demandée n'est pas dans `scope.yml`, ou est `authorized: false`,
l'agent **s'arrête** et le signale. Il ne « devine » jamais un périmètre.
