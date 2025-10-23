# 📘 Guide d'utilisation détaillé

## Table des matières

1. [Première utilisation](#première-utilisation)
2. [Workflow recommandé](#workflow-recommandé)
3. [Conseils pour de meilleurs résultats](#conseils-pour-de-meilleurs-résultats)
4. [Questions fréquentes](#questions-fréquentes)

## Première utilisation

### Étape 1: Obtenir votre clé API Gemini

1. Rendez-vous sur https://makersuite.google.com/app/apikey
2. Connectez-vous avec votre compte Google
3. Cliquez sur "Create API Key"
4. Sélectionnez un projet Google Cloud (ou créez-en un nouveau)
5. Copiez la clé API générée (elle commence par "AIza...")

💡 **Astuce**: Gardez cette clé en sécurité! Ne la partagez jamais publiquement.

### Étape 2: Préparer vos documents

Pour de meilleurs résultats, préparez:

**Votre CV (format texte recommandé):**
```
[Votre Nom]
[Titre professionnel]

EXPÉRIENCE PROFESSIONNELLE
--------------------
[Poste] - [Entreprise] | [Dates]
- Réalisation 1
- Réalisation 2

COMPÉTENCES
-----------
- Compétence technique 1
- Compétence technique 2
...
```

**Votre lettre de motivation (template générique):**
```
Objet: Candidature pour [type de poste]

Madame, Monsieur,

[Paragraphe d'introduction]
[Paragraphe sur votre expérience]
[Paragraphe sur votre motivation]

Cordialement,
[Votre nom]
```

### Étape 3: Charger l'extension

1. Téléchargez ou clonez le projet
2. Générez les icônes: `python3 generate_icons.py`
3. Ouvrez Chrome → `chrome://extensions/`
4. Activez le "Mode développeur"
5. Cliquez "Charger l'extension non empaquetée"
6. Sélectionnez le dossier du projet

✅ L'icône de l'extension apparaît dans votre barre d'outils!

## Workflow recommandé

### Scénario: Postuler à une offre d'emploi

**1. Configuration (une seule fois)**
```
☐ Installer l'extension
☐ Ajouter la clé API
☐ Uploader le CV de base
☐ Uploader la lettre de base
```

**2. Pour chaque offre (2-3 minutes)**
```
☐ Ouvrir l'offre d'emploi dans Chrome
☐ Lire rapidement l'offre
☐ Cliquer sur l'extension
☐ Cliquer "Analyser l'Offre"
☐ Attendre l'analyse (30-60 secondes)
☐ Consulter l'analyse du poste
☐ Lire le CV adapté
☐ Lire la lettre adaptée
☐ Télécharger les documents
☐ Personnaliser si nécessaire
☐ Envoyer la candidature!
```

### Exemple concret

**Situation**: Vous postulez à un poste de "Développeur Full Stack"

1. **Ouvrez l'offre** sur LinkedIn, Indeed, ou le site de l'entreprise
2. **Lancez l'extension** en cliquant sur l'icône
3. **Cliquez "Analyser"** - L'extension va:
   - Extraire automatiquement le contenu de la page
   - Identifier les compétences requises (React, Node.js, MongoDB, etc.)
   - Analyser le niveau d'expérience demandé
   - Détecter les mots-clés importants

4. **Consultez les résultats**:
   - **Onglet 1 (Analyse)**: 
     ```
     COMPÉTENCES REQUISES:
     - React.js (obligatoire)
     - Node.js (obligatoire)
     - MongoDB (souhaité)
     - Docker (plus)
     
     MOTS-CLÉS: API REST, microservices, agile...
     ```
   
   - **Onglet 2 (CV adapté)**:
     Votre CV est réorganisé pour mettre en avant vos expériences avec React et Node.js
   
   - **Onglet 3 (Lettre adaptée)**:
     Votre lettre mentionne spécifiquement votre passion pour les microservices et l'agilité

5. **Téléchargez et personnalisez**:
   - Vérifiez que les informations sont exactes
   - Ajoutez une touche personnelle
   - Corrigez les éventuelles erreurs

## Conseils pour de meilleurs résultats

### ✅ DO (À faire)

**Pour votre CV de base:**
- ✅ Listez TOUTES vos expériences et compétences
- ✅ Utilisez des verbes d'action (développé, géré, optimisé...)
- ✅ Quantifiez vos réalisations (augmentation de 30%, équipe de 5 personnes...)
- ✅ Gardez un format chronologique clair

**Pour votre lettre de base:**
- ✅ Écrivez une lettre générique mais professionnelle
- ✅ Mentionnez vos principales qualités
- ✅ Expliquez votre parcours en général
- ✅ Terminez par une formule de politesse

**Lors de l'utilisation:**
- ✅ Vérifiez que la page d'offre est bien chargée
- ✅ Utilisez des offres d'emploi complètes (pas juste un titre)
- ✅ Relisez toujours les documents générés
- ✅ Personnalisez avec des détails spécifiques à l'entreprise

### ❌ DON'T (À éviter)

- ❌ N'utilisez pas de CV avec que des mots-clés (soyez naturel)
- ❌ Ne mentez jamais sur vos compétences
- ❌ N'envoyez pas les documents générés sans les relire
- ❌ Ne réutilisez pas le même CV adapté pour plusieurs offres différentes
- ❌ N'oubliez pas d'adapter le nom de l'entreprise dans la lettre

### 🎯 Optimisation des résultats

**Votre CV de base devrait contenir:**
```
✓ Titre professionnel clair
✓ Résumé professionnel (3-4 lignes)
✓ Expériences avec dates précises
✓ Réalisations mesurables
✓ Compétences techniques ET soft skills
✓ Formation
✓ Langues
✓ Certifications (si applicable)
```

**Testez avec différents types d'offres:**
- Offres très détaillées → Meilleurs résultats
- Offres courtes → Résultats génériques
- Offres en anglais → Fonctionne aussi!

## Questions fréquentes

### 📌 L'extension fonctionne-t-elle hors ligne?

Non, elle nécessite une connexion internet pour communiquer avec l'API Gemini.

### 📌 Combien coûte l'utilisation?

L'API Gemini offre un quota gratuit de:
- 60 requêtes par minute
- 1500 requêtes par jour

Pour un usage personnel de recherche d'emploi, c'est largement suffisant!

### 📌 Mes données sont-elles sécurisées?

Oui:
- Vos documents sont stockés localement (chrome.storage.local)
- Seule l'API Gemini reçoit les données pendant l'analyse
- Aucun serveur tiers n'est utilisé
- Votre clé API reste sur votre machine

### 📌 L'extension fonctionne sur quels sites?

Elle fonctionne sur tous les sites web! Les plus courants:
- LinkedIn Jobs
- Indeed
- Welcome to the Jungle
- Monster
- Sites carrières d'entreprises
- Pages web en général

### 📌 Puis-je utiliser des fichiers PDF?

Version actuelle: Support limité
- Conversion recommandée en TXT d'abord
- Améliorations prévues dans les prochaines versions

### 📌 Les résultats sont-ils toujours parfaits?

Non, l'IA peut faire des erreurs. **Relisez TOUJOURS** avant d'envoyer:
- Vérifiez les dates et noms d'entreprises
- Assurez-vous que les compétences mentionnées sont exactes
- Ajoutez des détails personnels sur l'entreprise
- Corrigez le style si nécessaire

### 📌 Que faire si l'analyse échoue?

1. Vérifiez votre connexion internet
2. Vérifiez que votre clé API est valide
3. Rafraîchissez la page de l'offre
4. Essayez avec une offre différente
5. Consultez la console (F12) pour les erreurs

### 📌 Puis-je utiliser l'extension pour autre chose?

Oui! Elle peut adapter des documents pour:
- Candidatures spontanées
- Demandes de stage
- Propositions de freelance
- N'importe quel texte nécessitant une adaptation

### 📌 Comment améliorer la qualité des adaptations?

1. **Affinez votre CV de base** avec plus de détails
2. **Utilisez des offres complètes** (pas juste un titre)
3. **Relancez l'analyse** si le résultat ne vous plaît pas
4. **Personnalisez** le résultat final manuellement

## 💡 Astuces d'experts

### Astuce 1: Le CV "exhaustif"
Créez un CV de base TRÈS complet avec toutes vos expériences, même mineures. L'IA choisira les plus pertinentes!

### Astuce 2: Versions par secteur
Créez plusieurs CV de base selon les secteurs:
- CV_Tech.txt (pour les postes techniques)
- CV_Management.txt (pour les postes de gestion)
- CV_Commercial.txt (pour les postes commerciaux)

### Astuce 3: Mots-clés dans le CV de base
Incluez naturellement des mots-clés variés dans votre CV de base. L'IA les utilisera quand pertinent.

### Astuce 4: La lettre modulaire
Écrivez une lettre avec plusieurs paragraphes interchangeables sur différents aspects de votre profil.

### Astuce 5: Analyse seule
Utilisez uniquement l'onglet "Analyse" pour comprendre ce que recherche vraiment l'employeur!

## 🎓 Aller plus loin

### Combiner avec d'autres outils

1. **Grammarly** pour la correction orthographique
2. **LinkedIn** pour rechercher des employés de l'entreprise
3. **Glassdoor** pour comprendre la culture d'entreprise
4. **Canva** pour créer une version PDF design de votre CV

### Workflow complet de candidature

```
1. Trouver l'offre
2. Rechercher l'entreprise (site, LinkedIn, Glassdoor)
3. Utiliser l'extension pour adapter les documents
4. Personnaliser avec des infos sur l'entreprise
5. Corriger avec Grammarly
6. Créer une version PDF design
7. Envoyer la candidature
8. Noter dans un tableau de suivi
9. Relancer après 1-2 semaines
```

---

**Besoin d'aide? Consultez le README.md ou ouvrez une issue sur GitHub!**

Bonne chance! 🍀

