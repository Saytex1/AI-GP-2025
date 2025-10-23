# 🚀 Guide d'installation rapide

## Méthode 1: Installation facile (Recommandée)

### Étape 1: Générer les icônes

1. Ouvrez le fichier `generate_icons.html` dans Google Chrome
2. Cliquez sur "Générer les icônes"
3. Téléchargez les 3 icônes (16x16, 48x48, 128x128)
4. Placez-les dans le dossier `icons/`

### Étape 2: Charger l'extension

1. Ouvrez Chrome et allez sur `chrome://extensions/`
2. Activez le **Mode développeur** (toggle en haut à droite)
3. Cliquez sur **Charger l'extension non empaquetée**
4. Sélectionnez le dossier `/Users/mehdibelmihoub/Desktop/Google`
5. ✅ L'extension est installée!

### Étape 3: Obtenir votre clé API Gemini

1. Visitez [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Connectez-vous avec votre compte Google
3. Cliquez sur **Create API Key**
4. Copiez la clé (format: `AIza...`)

### Étape 4: Configurer l'extension

1. Cliquez sur l'icône de l'extension dans Chrome
2. Collez votre clé API
3. Cliquez sur **Sauvegarder**
4. Uploadez votre CV (format .txt recommandé)
5. Uploadez votre lettre de motivation (format .txt recommandé)
6. 🎉 Vous êtes prêt!

## Méthode 2: Installation avec Python (Alternative)

Si vous préférez utiliser Python pour générer les icônes:

```bash
# Installer Pillow (peut nécessiter des permissions)
pip3 install --user pillow

# Générer les icônes
python3 generate_icons.py
```

Puis suivez les étapes 2-4 de la Méthode 1.

## Vérification de l'installation

Une fois installée, vous devriez voir:
- ✅ L'icône de l'extension dans la barre d'outils Chrome
- ✅ Un badge "📄" sur l'icône quand vous visitez une page web
- ✅ Un popup qui s'ouvre quand vous cliquez sur l'icône

## Préparer vos documents

### Format recommandé pour le CV (fichier .txt)

```
[VOTRE NOM]
[Titre professionnel]
[Email] | [Téléphone] | [LinkedIn]

RÉSUMÉ PROFESSIONNEL
-------------------
[2-3 phrases sur votre profil et objectifs]

EXPÉRIENCE PROFESSIONNELLE
-------------------------
[Titre du poste] | [Entreprise] | [Ville]
[Date début] - [Date fin]
• Réalisation 1 avec résultats mesurables
• Réalisation 2 avec impact quantifié
• Responsabilité 3

[Titre du poste précédent] | [Entreprise] | [Ville]
[Date début] - [Date fin]
• Réalisation 1
• Réalisation 2

COMPÉTENCES
-----------
Techniques: [liste de compétences séparées par des virgules]
Soft skills: [liste de compétences comportementales]
Langues: [Français (natif), Anglais (C1), etc.]

FORMATION
---------
[Diplôme] | [Établissement] | [Année]
[Autre diplôme] | [Établissement] | [Année]

CERTIFICATIONS (optionnel)
-------------------------
[Nom de la certification] | [Organisme] | [Année]
```

### Format recommandé pour la lettre (fichier .txt)

```
Objet: Candidature pour un poste de [type de poste général]

Madame, Monsieur,

[Paragraphe 1: Présentation et intérêt pour le type de poste]
Actuellement [votre situation], je suis à la recherche de nouvelles opportunités 
dans le domaine de [votre domaine]. Mon parcours de [X] années m'a permis de 
développer des compétences en [compétences principales].

[Paragraphe 2: Vos expériences et réalisations]
Au cours de mes précédentes expériences, notamment chez [entreprise], j'ai pu 
[réalisation majeure]. J'ai également [autre réalisation], ce qui m'a permis 
de [résultat concret].

[Paragraphe 3: Ce que vous pouvez apporter]
Ma maîtrise de [compétences clés] et mon expérience en [domaine] me permettent 
de contribuer efficacement à [type de projets]. Je suis particulièrement 
intéressé par [aspects du métier qui vous motivent].

[Paragraphe 4: Conclusion]
Convaincu que mon profil correspond aux exigences de ce type de poste, je serais 
ravi d'échanger avec vous pour discuter de la manière dont je pourrais contribuer 
à vos projets.

Dans l'attente de votre retour, je vous prie d'agréer, Madame, Monsieur, 
l'expression de mes salutations distinguées.

[Votre nom]
```

## Conversion de fichiers

### PDF vers TXT (Mac)

```bash
# Méthode 1: Via Preview
# Ouvrir le PDF avec Preview > Sélectionner tout (Cmd+A) > Copier > Coller dans TextEdit

# Méthode 2: Via Terminal
textutil -convert txt CV.pdf -output CV.txt
```

### DOCX vers TXT (Mac)

```bash
textutil -convert txt CV.docx -output CV.txt
```

### En ligne (toutes plateformes)

Utilisez des outils gratuits:
- [CloudConvert](https://cloudconvert.com/)
- [Online-Convert](https://document.online-convert.com/)
- [Zamzar](https://www.zamzar.com/)

## Dépannage

### ❌ L'extension ne s'installe pas

**Problème**: "Manifest file is missing or unreadable"
**Solution**: Vérifiez que tous les fichiers sont présents:
- manifest.json
- popup.html, popup.css, popup.js
- content.js
- background.js
- icons/icon16.png, icons/icon48.png, icons/icon128.png

### ❌ Les icônes n'apparaissent pas

**Problème**: Icônes manquantes après installation
**Solution**: 
1. Générez les icônes avec `generate_icons.html`
2. Placez-les dans le dossier `icons/`
3. Rechargez l'extension (bouton refresh sur chrome://extensions/)

### ❌ "Failed to load extension"

**Problème**: Erreurs dans la console
**Solution**:
1. Vérifiez que vous avez bien Chrome (pas Edge, Brave, etc.)
2. Assurez-vous d'être en Mode développeur
3. Vérifiez les permissions dans manifest.json

### ❌ L'API Gemini ne fonctionne pas

**Problème**: "Invalid API key" ou "API error"
**Solution**:
1. Vérifiez que votre clé API commence par `AIza`
2. Assurez-vous d'avoir activé l'API Gemini sur Google Cloud
3. Vérifiez votre quota (gratuit: 60 req/min)
4. Testez la clé sur [AI Studio](https://makersuite.google.com/)

### ❌ Rien ne se passe lors de l'analyse

**Problème**: Le bouton "Analyser" ne fait rien
**Solution**:
1. Ouvrez la console (F12) et regardez les erreurs
2. Vérifiez que vous êtes sur une vraie page web (pas chrome://...)
3. Rafraîchissez la page de l'offre d'emploi
4. Rechargez l'extension

## Test rapide

Pour vérifier que tout fonctionne:

1. Ouvrez [cette offre d'emploi exemple](https://www.welcometothejungle.com/fr/jobs)
2. Cliquez sur n'importe quelle offre
3. Ouvrez l'extension
4. Si tout est configuré, le bouton "Analyser" devrait être actif
5. Cliquez dessus et attendez 30-60 secondes
6. Vous devriez voir les résultats dans les 3 onglets

## Ressources supplémentaires

- 📖 [README.md](README.md) - Documentation complète
- 📘 [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) - Guide détaillé
- 🔑 [Obtenir une clé API](https://makersuite.google.com/app/apikey)
- 💬 [Documentation Gemini](https://ai.google.dev/docs)

## Besoin d'aide?

Si vous rencontrez des problèmes:
1. Consultez la section "Résolution des problèmes" dans README.md
2. Vérifiez la console Chrome (F12 > Console)
3. Ouvrez une issue sur GitHub (si applicable)

---

**Installation terminée? Consultez le [GUIDE_UTILISATION.md](GUIDE_UTILISATION.md) pour apprendre à l'utiliser efficacement! 🚀**

