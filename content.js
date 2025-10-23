// content.js

let lastExtractedJobUrl = null; // Pour éviter les doublons

function extractJobDescription() {
  // Sélecteur du container de description
  const descriptionContainer = document.querySelector(
    ".jobs-description__content"
  );

  if (!descriptionContainer) {
    return null;
  }

  // Récupération du contenu textuel
  const textContent = descriptionContainer.querySelector(
    ".jobs-description-content__text--stretch"
  );

  if (!textContent) {
    return null;
  }

  // Extraction du nom de l'entreprise
  const companyElement = document.querySelector(
    ".job-details-jobs-unified-top-card__company-name a"
  );
  const companyName = companyElement
    ? companyElement.innerText.trim()
    : "Non trouvé";

  // Extraction de l'intitulé du poste
  const jobTitleElement = document.querySelector(
    ".job-details-jobs-unified-top-card__job-title h1 a"
  );
  const jobTitle = jobTitleElement
    ? jobTitleElement.innerText.trim()
    : "Non trouvé";

  // Récupérer l'URL du poste pour détecter les changements
  const currentJobUrl = jobTitleElement
    ? jobTitleElement.href
    : window.location.href;

  const jobData = {
    company: companyName,
    jobTitle: jobTitle,
    fullText: textContent.innerText,
  };

  return { jobData, currentJobUrl };
}

function logJobData() {
  const result = extractJobDescription();

  if (!result) return;

  const { jobData, currentJobUrl } = result;

  // Ne log que si c'est une nouvelle offre
  if (currentJobUrl !== lastExtractedJobUrl) {
    lastExtractedJobUrl = currentJobUrl;
    console.log("✅ Description de poste extraite:");
    console.log("═══════════════════════════════════════");
    console.log(jobData.fullText);
    console.log("═══════════════════════════════════════");
    console.log("📊 Détails complets:", jobData);
  }
}

// Fonction pour observer les changements de DOM avec debounce
let debounceTimer;
function observeJobDescription() {
  const observer = new MutationObserver(() => {
    // Annuler le timer précédent
    clearTimeout(debounceTimer);

    // Attendre 500ms avant d'extraire (pour éviter les multiples déclenchements)
    debounceTimer = setTimeout(() => {
      logJobData();
    }, 500);
  });

  // Observer le body pour les changements
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  // Essayer d'extraire immédiatement après un court délai
  setTimeout(() => {
    logJobData();
  }, 1000);
}

// Lancer l'observation au chargement de la page
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", observeJobDescription);
} else {
  observeJobDescription();
}

console.log("🔍 LinkedIn Job Description Extractor activé");
