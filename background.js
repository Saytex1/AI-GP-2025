// Service Worker pour gérer l'API Gemini

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Écouter les messages depuis le popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeWithGemini') {
    handleGeminiAnalysis(request.data)
      .then(sendResponse)
      .catch(error => sendResponse({ error: error.message }));
    return true; // Indique qu'on va répondre de manière asynchrone
  }
});

// Gérer l'analyse avec Gemini
async function handleGeminiAnalysis(data) {
  const { apiKey, jobDescription, cv, coverLetter } = data;

  try {
    // 1. Analyser l'offre d'emploi
    console.log('Analyse de l\'offre d\'emploi...');
    const jobAnalysis = await callGeminiAPI(apiKey, createJobAnalysisPrompt(jobDescription));

    // 2. Adapter le CV
    console.log('Adaptation du CV...');
    const adaptedCV = await callGeminiAPI(apiKey, createCVAdaptationPrompt(jobDescription, cv, jobAnalysis));

    // 3. Adapter la lettre de motivation
    console.log('Adaptation de la lettre de motivation...');
    const adaptedCoverLetter = await callGeminiAPI(apiKey, createCoverLetterPrompt(jobDescription, coverLetter, jobAnalysis));

    return {
      jobAnalysis,
      adaptedCV,
      adaptedCoverLetter
    };
  } catch (error) {
    console.error('Erreur lors de l\'analyse Gemini:', error);
    throw error;
  }
}

// Appeler l'API Gemini
async function callGeminiAPI(apiKey, prompt) {
  const url = `${GEMINI_API_URL}?key=${apiKey}`;

  const requestBody = {
    contents: [{
      parts: [{
        text: prompt
      }]
    }],
    generationConfig: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 2048,
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Erreur API Gemini: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Réponse API invalide');
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Erreur lors de l\'appel API:', error);
    throw error;
  }
}

// Créer le prompt pour l'analyse de l'offre d'emploi
function createJobAnalysisPrompt(jobDescription) {
  return `Tu es un expert en recrutement et en analyse d'offres d'emploi. Analyse cette offre d'emploi et extrais les informations clés suivantes:

OFFRE D'EMPLOI:
${jobDescription}

---

Fournis une analyse structurée comprenant:

1. POSTE ET ENTREPRISE:
   - Titre du poste
   - Nom de l'entreprise (si mentionné)
   - Secteur d'activité

2. COMPÉTENCES REQUISES:
   - Compétences techniques (hard skills)
   - Compétences comportementales (soft skills)
   - Niveau d'expérience requis

3. RESPONSABILITÉS PRINCIPALES:
   - Liste des missions clés du poste

4. MOTS-CLÉS IMPORTANTS:
   - Technologies, outils, méthodologies mentionnés
   - Termes spécifiques à retenir

5. PROFIL RECHERCHÉ:
   - Formation souhaitée
   - Expérience requise
   - Qualités attendues

6. RECOMMANDATIONS POUR L'ADAPTATION DU CV:
   - Quels éléments mettre en avant
   - Quels mots-clés utiliser

Sois précis, concis et structuré dans ton analyse.`;
}

// Créer le prompt pour l'adaptation du CV
function createCVAdaptationPrompt(jobDescription, cv, jobAnalysis) {
  return `Tu es un expert en rédaction de CV. Tu dois adapter le CV suivant pour qu'il corresponde parfaitement à l'offre d'emploi.

OFFRE D'EMPLOI:
${jobDescription}

---

ANALYSE DE L'OFFRE:
${jobAnalysis}

---

CV ACTUEL:
${cv}

---

INSTRUCTIONS:
1. Réorganise et reformule le CV pour mettre en avant les compétences et expériences les plus pertinentes pour ce poste
2. Intègre les mots-clés importants identifiés dans l'offre
3. Adapte le résumé/profil professionnel pour refléter l'adéquation avec le poste
4. Mets en avant les réalisations et expériences qui correspondent aux responsabilités du poste
5. Conserve TOUTES les informations factuelles (dates, noms d'entreprises, diplômes)
6. N'invente AUCUNE information
7. Garde le même format général mais optimise le contenu

Génère le CV adapté, prêt à être utilisé. Sois professionnel et percutant.`;
}

// Créer le prompt pour l'adaptation de la lettre de motivation
function createCoverLetterPrompt(jobDescription, coverLetter, jobAnalysis) {
  return `Tu es un expert en rédaction de lettres de motivation. Tu dois adapter la lettre de motivation suivante pour qu'elle corresponde parfaitement à l'offre d'emploi.

OFFRE D'EMPLOI:
${jobDescription}

---

ANALYSE DE L'OFFRE:
${jobAnalysis}

---

LETTRE DE MOTIVATION ACTUELLE:
${coverLetter}

---

INSTRUCTIONS:
1. Adapte la lettre pour qu'elle réponde spécifiquement aux besoins du poste
2. Fais le lien entre l'expérience du candidat et les responsabilités du poste
3. Intègre naturellement les mots-clés de l'offre
4. Montre la motivation spécifique pour ce poste et cette entreprise
5. Conserve le ton professionnel et la structure d'une lettre de motivation
6. Mets en avant les compétences et qualités qui correspondent au profil recherché
7. N'invente AUCUNE information sur le candidat
8. Garde une longueur raisonnable (environ 1 page)

Génère la lettre de motivation adaptée, prête à être utilisée. Sois persuasif et authentique.`;
}

// Installer l'extension
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Extension CV & Lettre Optimiseur installée!');
    
    // Ouvrir la page de bienvenue
    chrome.tabs.create({
      url: 'https://makersuite.google.com/app/apikey'
    });
  }
});

