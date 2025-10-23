# 📄 CV & Lettre Optimiseur - Extension Chrome

Une extension Chrome intelligente qui analyse automatiquement les offres d'emploi et adapte votre CV et lettre de motivation en utilisant l'API Gemini de Google.

## 🌟 Fonctionnalités

- ✅ **Extraction automatique** du contenu des offres d'emploi
- 🤖 **Analyse intelligente** avec l'API Gemini Pro
- 📝 **Adaptation personnalisée** de votre CV et lettre de motivation
- 💾 **Sauvegarde automatique** de vos documents
- 📥 **Téléchargement** des documents adaptés
- 🎨 **Interface moderne** et intuitive

## 🚀 Installation

### 1. Prérequis

- Google Chrome (version 88 ou supérieure)
- Une clé API Gemini (gratuite) - [Obtenir ici](https://makersuite.google.com/app/apikey)

### 2. Génération des icônes

Avant de charger l'extension, générez les icônes:

```bash
# Installer Pillow si nécessaire
pip install pillow

# Générer les icônes
python3 generate_icons.py
```

### 3. Charger l'extension dans Chrome

1. Ouvrez Chrome et allez sur `chrome://extensions/`
2. Activez le **Mode développeur** (coin supérieur droit)
3. Cliquez sur **Charger l'extension non empaquetée**
4. Sélectionnez le dossier contenant l'extension

## 📖 Utilisation

### Configuration initiale

1. Cliquez sur l'icône de l'extension dans la barre d'outils Chrome
2. Entrez votre clé API Gemini et cliquez sur **Sauvegarder**
3. Uploadez votre CV (formats acceptés: PDF, DOCX, TXT)
4. Uploadez votre lettre de motivation (formats acceptés: PDF, DOCX, TXT)

### Utilisation quotidienne

1. Ouvrez une offre d'emploi dans votre navigateur
2. Cliquez sur l'icône de l'extension
3. Cliquez sur **Analyser l'Offre et Adapter mes Documents**
4. Attendez quelques secondes pendant l'analyse
5. Consultez les résultats dans les 3 onglets:
   - **Analyse du Poste**: Compétences requises, mots-clés, recommandations
   - **CV Adapté**: Votre CV optimisé pour ce poste
   - **Lettre Adaptée**: Votre lettre de motivation personnalisée
6. Téléchargez les documents adaptés

## 🔑 Obtenir une clé API Gemini

1. Visitez [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Connectez-vous avec votre compte Google
3. Cliquez sur **Create API Key**
4. Copiez la clé et collez-la dans l'extension

**Note**: L'API Gemini offre un quota gratuit généreux. Consultez les [tarifs](https://ai.google.dev/pricing) pour plus d'informations.

## 🎯 Cas d'utilisation

Cette extension est parfaite pour:

- **Chercheurs d'emploi** qui postulent à plusieurs offres
- **Professionnels en reconversion** qui doivent adapter leur profil
- **Candidats internationaux** qui doivent personnaliser leurs candidatures
- **Recruteurs** qui veulent optimiser les profils de leurs candidats

## 🛠️ Structure du projet

```
Google/
├── manifest.json           # Configuration de l'extension
├── popup.html             # Interface utilisateur
├── popup.css              # Styles de l'interface
├── popup.js               # Logique de l'interface
├── content.js             # Script d'extraction de contenu
├── background.js          # Service worker et API Gemini
├── generate_icons.py      # Script de génération des icônes
├── icons/                 # Icônes de l'extension
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # Ce fichier

```

## 🔒 Confidentialité et sécurité

- ✅ **Données locales**: Votre CV et lettre sont stockés localement dans votre navigateur
- ✅ **Pas de serveur tiers**: Communication directe avec l'API Gemini
- ✅ **Clé API sécurisée**: Votre clé est stockée localement (chrome.storage)
- ✅ **Open source**: Code transparent et auditable

## ⚙️ Permissions requises

L'extension demande les permissions suivantes:

- **activeTab**: Pour lire le contenu de la page active
- **storage**: Pour sauvegarder vos documents et votre clé API
- **scripting**: Pour injecter le script d'extraction
- **host_permissions (all_urls)**: Pour fonctionner sur tous les sites d'offres d'emploi

## 🐛 Résolution des problèmes

### L'extension ne détecte pas le contenu de la page

- Assurez-vous que la page est complètement chargée
- Certains sites utilisent des protections anti-scraping
- Essayez de rafraîchir la page et réessayez

### Erreur "Clé API invalide"

- Vérifiez que vous avez copié la clé complète
- Assurez-vous que l'API Gemini est activée pour votre clé
- Vérifiez que vous n'avez pas dépassé le quota gratuit

### Les fichiers uploadés ne sont pas reconnus

- Actuellement, seuls les fichiers texte (.txt) sont pleinement supportés
- Pour PDF/DOCX, convertissez-les d'abord en TXT
- **Amélioration future**: Support natif de PDF et DOCX

## 🚧 Améliorations futures

- [ ] Support natif des fichiers PDF et DOCX
- [ ] Historique des candidatures
- [ ] Templates personnalisables
- [ ] Export en différents formats (PDF, DOCX)
- [ ] Comparaison avant/après
- [ ] Suggestions de mots-clés manquants
- [ ] Intégration avec LinkedIn
- [ ] Mode sombre

## 📝 Notes importantes

### Formats de fichiers

⚠️ **Version actuelle**: Pour de meilleurs résultats, utilisez des fichiers texte (.txt)

Pour convertir vos documents:
- **PDF → TXT**: Utilisez Adobe Reader, Preview (Mac), ou des outils en ligne
- **DOCX → TXT**: Ouvrez dans Word et "Enregistrer sous" → Format texte

### Qualité des résultats

La qualité de l'adaptation dépend de:
- La clarté de l'offre d'emploi
- La qualité de votre CV et lettre d'origine
- La pertinence de votre profil pour le poste

**Conseil**: Relisez toujours les documents adaptés avant de les envoyer!

## 📄 Licence

Ce projet est fourni "tel quel" à des fins éducatives et personnelles.

## 🤝 Contribution

Les contributions sont les bienvenues! N'hésitez pas à:
- Signaler des bugs
- Proposer des améliorations
- Soumettre des pull requests

## 👨‍💻 Auteur

Créé avec ❤️ pour faciliter la recherche d'emploi

## 🙏 Remerciements

- Google pour l'API Gemini
- La communauté Chrome Extensions
- Tous les chercheurs d'emploi qui méritent les meilleurs outils

---

**Bonne chance dans vos recherches d'emploi! 🚀**

