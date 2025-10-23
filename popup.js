// État global de l'application
const appState = {
  apiKey: null,
  cvFile: null,
  cvText: null,
  coverLetterFile: null,
  coverLetterText: null,
  jobDescription: null,
  results: null
};

// Initialisation
document.addEventListener('DOMContentLoaded', async () => {
  await loadSavedData();
  setupEventListeners();
  updateUIState();
});

// Charger les données sauvegardées
async function loadSavedData() {
  try {
    const data = await chrome.storage.local.get([
      'apiKey', 
      'cvText', 
      'coverLetterText'
    ]);
    
    if (data.apiKey) {
      appState.apiKey = data.apiKey;
      document.getElementById('api-key').value = data.apiKey;
      showStatus('api-status', 'Clé API chargée', 'success');
    }
    
    if (data.cvText) {
      appState.cvText = data.cvText;
      showFileStatus('cv-status', 'CV chargé depuis le stockage', 'success');
    }
    
    if (data.coverLetterText) {
      appState.coverLetterText = data.coverLetterText;
      showFileStatus('cover-letter-status', 'Lettre chargée depuis le stockage', 'success');
    }
  } catch (error) {
    console.error('Erreur lors du chargement des données:', error);
  }
}

// Configuration des événements
function setupEventListeners() {
  // Sauvegarde de la clé API
  document.getElementById('save-api-key').addEventListener('click', async () => {
    const apiKey = document.getElementById('api-key').value.trim();
    if (!apiKey) {
      showStatus('api-status', 'Veuillez entrer une clé API', 'error');
      return;
    }
    
    appState.apiKey = apiKey;
    await chrome.storage.local.set({ apiKey });
    showStatus('api-status', 'Clé API sauvegardée avec succès!', 'success');
    updateUIState();
  });

  // Upload du CV
  document.getElementById('cv-upload').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
      await processFile(file, 'cv');
    }
  });

  // Upload de la lettre de motivation
  document.getElementById('cover-letter-upload').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
      await processFile(file, 'coverLetter');
    }
  });

  // Bouton d'analyse
  document.getElementById('analyze-btn').addEventListener('click', analyzeAndOptimize);

  // Onglets de résultats
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.tab;
      switchTab(tabName);
    });
  });

  // Téléchargements
  document.getElementById('download-cv').addEventListener('click', () => {
    downloadFile(appState.results.adaptedCV, 'CV_Adapte.txt', 'text/plain');
  });

  document.getElementById('download-letter').addEventListener('click', () => {
    downloadFile(appState.results.adaptedCoverLetter, 'Lettre_Motivation_Adaptee.txt', 'text/plain');
  });
}

// Traitement des fichiers uploadés
async function processFile(file, type) {
  const statusId = type === 'cv' ? 'cv-status' : 'cover-letter-status';
  
  try {
    showFileStatus(statusId, `Lecture de ${file.name}...`, '');
    
    const text = await readFileAsText(file);
    
    if (type === 'cv') {
      appState.cvFile = file;
      appState.cvText = text;
      await chrome.storage.local.set({ cvText: text });
      showFileStatus(statusId, `✓ ${file.name} chargé (${(file.size / 1024).toFixed(1)} KB)`, 'success');
    } else {
      appState.coverLetterFile = file;
      appState.coverLetterText = text;
      await chrome.storage.local.set({ coverLetterText: text });
      showFileStatus(statusId, `✓ ${file.name} chargé (${(file.size / 1024).toFixed(1)} KB)`, 'success');
    }
    
    updateUIState();
  } catch (error) {
    showFileStatus(statusId, `Erreur: ${error.message}`, 'error');
  }
}

// Lire un fichier comme texte
function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const text = e.target.result;
      resolve(text);
    };
    
    reader.onerror = () => {
      reject(new Error('Erreur lors de la lecture du fichier'));
    };
    
    // Pour les fichiers texte
    if (file.type.includes('text') || file.name.endsWith('.txt')) {
      reader.readAsText(file);
    } else {
      // Pour PDF/DOCX, on lit comme texte (simplifié - dans une vraie app, utiliser une lib)
      reader.readAsText(file);
    }
  });
}

// Analyser et optimiser
async function analyzeAndOptimize() {
  const progressDiv = document.getElementById('progress');
  const resultsSection = document.getElementById('results-section');
  
  try {
    // Afficher le loader
    progressDiv.style.display = 'block';
    resultsSection.style.display = 'none';
    
    // 1. Extraire le contenu de la page
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'extractContent' });
    
    if (!response || !response.content) {
      throw new Error('Impossible d\'extraire le contenu de la page');
    }
    
    appState.jobDescription = response.content;
    
    // 2. Envoyer à l'API Gemini via le background script
    const results = await chrome.runtime.sendMessage({
      action: 'analyzeWithGemini',
      data: {
        apiKey: appState.apiKey,
        jobDescription: appState.jobDescription,
        cv: appState.cvText,
        coverLetter: appState.coverLetterText
      }
    });
    
    if (results.error) {
      throw new Error(results.error);
    }
    
    // 3. Afficher les résultats
    appState.results = results;
    displayResults(results);
    
    progressDiv.style.display = 'none';
    resultsSection.style.display = 'block';
    
  } catch (error) {
    progressDiv.style.display = 'none';
    alert(`Erreur: ${error.message}`);
    console.error('Erreur d\'analyse:', error);
  }
}

// Afficher les résultats
function displayResults(results) {
  document.getElementById('job-analysis-content').textContent = results.jobAnalysis;
  document.getElementById('cv-adapted-content').textContent = results.adaptedCV;
  document.getElementById('letter-adapted-content').textContent = results.adaptedCoverLetter;
}

// Changer d'onglet
function switchTab(tabName) {
  // Désactiver tous les onglets
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  // Activer l'onglet sélectionné
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  document.getElementById(tabName).classList.add('active');
}

// Télécharger un fichier
function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Afficher un statut
function showStatus(elementId, message, type) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.className = 'status-message';
  if (type) element.classList.add(type);
}

// Afficher le statut d'un fichier
function showFileStatus(elementId, message, type) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.className = 'file-status';
  if (type) element.classList.add(type);
}

// Mettre à jour l'état de l'interface
function updateUIState() {
  const analyzeBtn = document.getElementById('analyze-btn');
  const canAnalyze = appState.apiKey && appState.cvText && appState.coverLetterText;
  analyzeBtn.disabled = !canAnalyze;
}

