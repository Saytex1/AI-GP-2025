# 📚 Index de la documentation

Bienvenue dans l'extension **CV & Lettre Optimiseur**! Voici un guide pour naviguer dans la documentation.

## 🚀 Par où commencer?

### Si vous voulez installer rapidement (5 min)
👉 **[QUICK_START.md](QUICK_START.md)** - Guide express

### Si c'est votre première installation
👉 **[INSTALLATION.md](INSTALLATION.md)** - Guide d'installation détaillé

### Si vous voulez comprendre comment ça marche
👉 **[README.md](README.md)** - Documentation complète

### Si vous voulez optimiser votre utilisation
👉 **[GUIDE_UTILISATION.md](GUIDE_UTILISATION.md)** - Astuces et bonnes pratiques

## 📁 Structure du projet

```
Google/
│
├── 📄 FICHIERS PRINCIPAUX DE L'EXTENSION
│   ├── manifest.json          # Configuration Chrome Extension
│   ├── popup.html             # Interface utilisateur
│   ├── popup.css              # Styles de l'interface
│   ├── popup.js               # Logique de l'interface
│   ├── content.js             # Extraction du contenu des pages
│   └── background.js          # API Gemini et logique backend
│
├── 🎨 GÉNÉRATION D'ICÔNES
│   ├── generate_icons.html    # Générateur web (recommandé)
│   ├── generate_icons.py      # Générateur Python (avec Pillow)
│   └── generate_icons_simple.py # Générateur Python sans dépendances
│
├── 📁 DOSSIERS
│   ├── icons/                 # Icônes de l'extension (16, 48, 128px)
│   └── exemples/              # Exemples de CV et lettre
│       ├── cv_exemple.txt
│       └── lettre_motivation_exemple.txt
│
├── 📚 DOCUMENTATION
│   ├── README.md              # Documentation principale
│   ├── QUICK_START.md         # Guide rapide (5 min)
│   ├── INSTALLATION.md        # Installation détaillée
│   ├── GUIDE_UTILISATION.md   # Guide d'utilisation avancé
│   ├── CHANGELOG.md           # Historique des versions
│   └── INDEX.md               # Ce fichier
│
└── 🛠️ CONFIGURATION
    ├── package.json           # Métadonnées du projet
    ├── .gitignore             # Fichiers à ignorer par Git
    └── setup.sh               # Script d'installation automatique
```

## 📖 Guide de lecture selon votre besoin

### 🎯 Je veux juste que ça marche
1. [QUICK_START.md](QUICK_START.md)
2. Lancez `./setup.sh` ou suivez les étapes manuellement
3. Testez avec `exemples/cv_exemple.txt`

### 🔧 Je veux comprendre l'installation
1. [INSTALLATION.md](INSTALLATION.md) - Installation pas à pas
2. [README.md](README.md) - Section "Installation"
3. Consultez `setup.sh` pour voir les étapes automatisées

### 📚 Je veux maîtriser l'outil
1. [README.md](README.md) - Vue d'ensemble complète
2. [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) - Conseils et astuces
3. Testez avec différentes offres d'emploi
4. Consultez [CHANGELOG.md](CHANGELOG.md) pour les fonctionnalités

### 🐛 J'ai un problème
1. **README.md** - Section "Résolution des problèmes"
2. **INSTALLATION.md** - Section "Dépannage"
3. **GUIDE_UTILISATION.md** - Section "Questions fréquentes"
4. Vérifiez la console Chrome (F12)

### 🚀 Je veux contribuer
1. [README.md](README.md) - Section "Contribution"
2. Étudiez le code source (bien commenté)
3. [CHANGELOG.md](CHANGELOG.md) - Améliorations futures prévues

## 📝 Fichiers par catégorie

### Documentation utilisateur
- **QUICK_START.md** - Démarrage rapide
- **INSTALLATION.md** - Installation détaillée
- **GUIDE_UTILISATION.md** - Utilisation avancée
- **README.md** - Documentation complète

### Documentation technique
- **CHANGELOG.md** - Versions et modifications
- **package.json** - Métadonnées du projet
- **manifest.json** - Configuration Chrome

### Code source
- **popup.{html,css,js}** - Interface utilisateur
- **content.js** - Extraction de contenu
- **background.js** - API et logique backend

### Utilitaires
- **setup.sh** - Script d'installation
- **generate_icons_*.{py,html}** - Générateurs d'icônes

### Exemples
- **exemples/cv_exemple.txt** - Exemple de CV
- **exemples/lettre_motivation_exemple.txt** - Exemple de lettre

## 🎓 Parcours d'apprentissage

### Niveau 1: Débutant (15 min)
1. ✅ Lisez [QUICK_START.md](QUICK_START.md)
2. ✅ Installez l'extension
3. ✅ Testez avec les exemples fournis

### Niveau 2: Intermédiaire (30 min)
1. ✅ Lisez [INSTALLATION.md](INSTALLATION.md) en détail
2. ✅ Préparez vos propres documents
3. ✅ Testez sur 3-5 offres d'emploi réelles
4. ✅ Consultez [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) - Section "Conseils"

### Niveau 3: Avancé (1h)
1. ✅ Lisez [README.md](README.md) en entier
2. ✅ Lisez [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) complètement
3. ✅ Examinez le code source
4. ✅ Personnalisez selon vos besoins
5. ✅ Explorez les améliorations possibles dans [CHANGELOG.md](CHANGELOG.md)

## 🔗 Liens rapides

### Documentation
- [README principal](README.md)
- [Guide rapide (5 min)](QUICK_START.md)
- [Installation complète](INSTALLATION.md)
- [Guide d'utilisation](GUIDE_UTILISATION.md)

### Ressources externes
- [API Gemini - Obtenir une clé](https://makersuite.google.com/app/apikey)
- [Documentation Gemini](https://ai.google.dev/docs)
- [Chrome Extensions - Documentation](https://developer.chrome.com/docs/extensions/)

### Support
- Console Chrome (F12) pour les erreurs
- Sections "Dépannage" dans chaque guide
- Issues GitHub (si applicable)

## ❓ Questions fréquentes

**Q: Quel fichier lire en premier?**
A: [QUICK_START.md](QUICK_START.md) pour commencer rapidement

**Q: Je n'arrive pas à installer, que faire?**
A: Consultez [INSTALLATION.md](INSTALLATION.md) section "Dépannage"

**Q: Comment améliorer mes résultats?**
A: Lisez [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) section "Conseils"

**Q: L'extension est-elle gratuite?**
A: Oui! L'API Gemini a un quota gratuit généreux (voir [README.md](README.md))

**Q: Où sont stockées mes données?**
A: Localement dans votre navigateur (voir [README.md](README.md) section "Confidentialité")

## 🎯 Checklist de démarrage

- [ ] Lire QUICK_START.md
- [ ] Générer les icônes (avec generate_icons.html ou .py)
- [ ] Installer l'extension dans Chrome
- [ ] Obtenir une clé API Gemini
- [ ] Configurer l'extension avec la clé API
- [ ] Préparer CV et lettre en format .txt
- [ ] Tester avec exemples/cv_exemple.txt
- [ ] Tester sur une vraie offre d'emploi
- [ ] Lire GUIDE_UTILISATION.md pour optimiser
- [ ] Consulter les conseils et astuces

## 💡 Conseils de navigation

1. **Commencez petit**: QUICK_START.md suffit pour démarrer
2. **Approfondissez au besoin**: Les autres docs sont là si vous bloquez
3. **Utilisez la recherche**: Ctrl+F dans les fichiers .md
4. **Consultez les exemples**: Dossier `exemples/` pour voir le format attendu

## 📊 Temps de lecture estimé

- **QUICK_START.md**: 5 minutes
- **INSTALLATION.md**: 10 minutes
- **GUIDE_UTILISATION.md**: 20 minutes
- **README.md**: 15 minutes
- **CHANGELOG.md**: 5 minutes
- **Total**: ~55 minutes pour tout lire

**Recommandation**: Commencez par QUICK_START.md (5 min), puis consultez le reste au besoin.

## 🎉 Prêt à commencer?

👉 **[Commencez par QUICK_START.md](QUICK_START.md)**

Bonne chance dans vos recherches d'emploi! 🚀

