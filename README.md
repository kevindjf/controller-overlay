# Overlay manette pour OBS

Affiche ta manette en direct dans OBS : boutons, sticks et gâchettes analogiques. Une URL à coller, rien à installer. Gratuit et open source.

## Installation

1. Branche la manette sur le PC qui fait tourner OBS.
2. Ouvre <https://kevindjf.github.io/controller-overlay/>, choisis ton skin et copie l'URL.
3. Dans OBS : **Sources** → **+** → **Navigateur**. Colle l'URL, largeur **960**, hauteur **715**.
4. Appuie sur un bouton : la manette réagit.

## Options

Elles s'ajoutent à la fin de l'URL, par exemple `controller.html?skin=kdl-blanc&tag=0`.

| Option | Effet |
|---|---|
| `skin=kdl-blanc` | choisit le skin : `kdl-noir` (par défaut), `kdl-blanc`, `kc-eternal`, `kc-rouge`, `noir`, `blanc` |
| `tag=0` | masque le marquage central (et le 45 des skins KDL). Le logo du pavé tactile reste |
| `demo=1` | animation automatique, sans manette |
| `test=1` | pilotage à la souris, au doigt ou au clavier |

## Sans connexion

Télécharge le projet (**Code** → **Download ZIP**) et décompresse-le. Dans la source navigateur, coche **Fichier local** et choisis `controller.html`. Garde les autres dossiers à côté. Ce mode affiche le premier skin de `skins/skins.js`.

## Proposer un skin

1. Télécharge un modèle : [coque noire](modele/modele-noir.png) ou [coque blanche](modele/modele-blanc.png).
2. Peins dessus, en gardant la taille (2000×1300) et le fond transparent.
3. Essaie ton image sur la page, section « Propose ton skin ». Rien n'est envoyé.
4. Envoie-la avec le [formulaire](https://github.com/kevindjf/controller-overlay/issues/new?template=skin.yml). Il faut un compte GitHub.

Une image et deux couleurs suffisent : les boutons, les sticks et les gâchettes prennent tes couleurs tout seuls.

### Ajouter un skin reçu

1. Mets l'image dans `skins/<id>/base.png`.
2. Ajoute une entrée dans [`skins/skins.js`](skins/skins.js) :

```js
{ id: 'mon-skin', name: 'Mon skin', author: 'pseudo', colors: ['#FF1E8C', '#FFD100'], layers: { base: 'mon-skin/base.png' } },
```

Ne change jamais l'`id` d'un skin publié : il fait partie des URL déjà collées dans OBS.

## Manettes testées

| Manette | Connexion | Résultat |
|---|---|---|
| DualSense (PS5) | USB, Windows 11, OBS 33 | Fonctionne, y compris en jeu |

Tu en as essayé une autre ? Ouvre une issue pour le dire.

## Si ça ne marche pas

- **Rien ne bouge** : appuie sur un bouton, puis clique sur **Actualiser** sur la source dans OBS.
- **Les mauvais boutons s'allument** : ferme Steam ou DS4Windows, puis rebranche la manette.
- **Deux PC** : l'overlay ne voit que la manette branchée sur le PC où tourne OBS.

## Licence

Le code est sous licence [MIT](LICENSE). Elle ne couvre pas les images (`skins`, `parts`, `modele`) : l'apparence de la manette appartient à Sony Interactive Entertainment, le logo et l'habillage KDL au Klub des Looser, le logo et les maillots KC à la Karmine Corp, et chaque skin à son auteur. Ce projet n'est ni affilié à Sony ou à la Karmine Corp, ni approuvé par eux.
