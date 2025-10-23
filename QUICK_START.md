# ⚡ Quick Start - 5 minutes

## 🎯 But

Installer et utiliser l'extension en moins de 5 minutes.

## 📋 Checklist rapide

### 1️⃣ Générer les icônes (1 min)

```bash
# Ouvrez le fichier dans Chrome:
# Double-cliquez sur: generate_icons.html

# Puis:
# 1. Clic sur "Générer les icônes"
# 2. Téléchargez les 3 icônes
# 3. Placez-les dans le dossier icons/
```

**Fichiers à obtenir:**
- ✅ `icons/icon16.png`
- ✅ `icons/icon48.png`
- ✅ `icons/icon128.png`

### 2️⃣ Installer l'extension (1 min)

1. Ouvrez Chrome
2. Allez sur `chrome://extensions/`
3. Activez **Mode développeur** (toggle en haut à droite)
4. **Charger l'extension non empaquetée**
5. Sélectionnez le dossier `/Users/mehdibelmihoub/Desktop/Google`

✅ **L'icône apparaît dans la barre d'outils!**

### 3️⃣ Obtenir une clé API Gemini (2 min)

1. Allez sur: https://makersuite.google.com/app/apikey
2. Connectez-vous avec Google
3. **Create API Key**
4. Copiez la clé (format: `AIza...`)

✅ **Clé API obtenue!**

### 4️⃣ Configurer l'extension (1 min)

1. Cliquez sur l'icône de l'extension
2. Collez votre clé API
3. **Sauvegarder**
4. Uploadez `exemples/cv_exemple.txt` (ou votre CV en .txt)
5. Uploadez `exemples/lettre_motivation_exemple.txt` (ou votre lettre en .txt)

✅ **Extension configurée!**

## 🚀 Premier test

### Test en 30 secondes:

1. Ouvrez une offre d'emploi (exemple: https://www.welcometothejungle.com/fr/jobs)
2. Cliquez sur l'extension
3. Clic sur **"Analyser l'Offre et Adapter mes Documents"**
4. Attendez 30-60 secondes
5. Consultez les résultats!

## 📝 Préparer vos propres documents

### CV (format .txt)

Copiez ce template dans un fichier `mon_cv.txt`:

```
[VOTRE NOM]
[Titre professionnel]
[Email] | [Téléphone]

RÉSUMÉ PROFESSIONNEL
-------------------
[2-3 phrases sur vous]

EXPÉRIENCE
----------
[Poste] | [Entreprise] | [Dates]
• Réalisation 1
• Réalisation 2

COMPÉTENCES
-----------
[Liste de compétences]

FORMATION
---------
[Diplôme] | [École] | [Année]
```

### Lettre (format .txt)

Copiez ce template dans `ma_lettre.txt`:

```
Objet: Candidature pour [type de poste]

Madame, Monsieur,

[Paragraphe 1: Qui vous êtes]

[Paragraphe 2: Votre expérience]

[Paragraphe 3: Votre motivation]

[Paragraphe 4: Conclusion]

Cordialement,
[Votre nom]
```

## ⚠️ Points importants

### ✅ À FAIRE

- Utiliser des fichiers .txt (pas PDF/DOCX pour l'instant)
- Relire les documents générés avant envoi
- Personnaliser avec le nom de l'entreprise
- Vérifier que les infos sont exactes

### ❌ À ÉVITER

- N'envoyez jamais sans relire
- Ne mentez pas sur vos compétences
- Ne réutilisez pas le même CV adapté pour des offres différentes

## 🆘 Aide rapide

### Problème: "Clé API invalide"
➡️ Vérifiez que la clé commence par `AIza`

### Problème: "Aucun contenu extrait"
➡️ Rafraîchissez la page de l'offre

### Problème: "Extension ne charge pas"
➡️ Vérifiez que les icônes sont bien dans `icons/`

### Problème: "Résultats bizarres"
➡️ Essayez avec une offre plus détaillée

## 📚 Pour aller plus loin

- 📖 [README.md](README.md) - Documentation complète
- 📘 [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) - Guide détaillé avec astuces
- 🔧 [INSTALLATION.md](INSTALLATION.md) - Guide d'installation complet

## 💡 Astuces

### Astuce 1: CV exhaustif
Créez un CV très complet. L'IA choisira ce qui est pertinent!

### Astuce 2: Test sur plusieurs offres
Testez avec 2-3 offres différentes pour voir l'adaptation

### Astuce 3: Utilisez les exemples
Commencez avec `exemples/cv_exemple.txt` pour tester

### Astuce 4: Quota API
Quota gratuit: 60 requêtes/min, 1500/jour. Largement suffisant!

## ✨ C'est parti!

Vous êtes prêt à optimiser vos candidatures! 🎉

**Temps total:** 5 minutes
**Difficulté:** Facile
**Résultat:** CV et lettre adaptés automatiquement

---

**Bon courage dans vos recherches! 🚀**

