// background.js

// Écouter les clics sur l'icône de l'extension
chrome.action.onClicked.addListener((tab) => {
  // Vérifier que nous sommes sur une page LinkedIn Jobs
  if (tab.url && tab.url.includes("linkedin.com/jobs")) {
    // Exécuter le script d'extraction
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: extractAndLog,
    });
  } else {
    console.log(
      "❌ Cette extension fonctionne uniquement sur les pages LinkedIn Jobs"
    );
  }
});

// Fonction qui sera injectée dans la page
function extractAndLog() {
  const descriptionContainer = document.querySelector(
    ".jobs-description__content"
  );

  if (!descriptionContainer) {
    console.log("❌ Container de description non trouvé");
    return;
  }

  const textContent = descriptionContainer.querySelector(
    ".jobs-description-content__text--stretch"
  );

  if (!textContent) {
    console.log("❌ Contenu textuel non trouvé");
    return;
  }

  const jobDescription = {
    fullText: textContent.innerText,
    htmlContent: textContent.innerHTML,
    extractedAt: new Date().toISOString(),
  };

  console.log("✅ Description extraite manuellement via l'icône:");
  console.log("═══════════════════════════════════════");
  console.log(jobDescription.fullText);
  console.log("═══════════════════════════════════════");
  console.log("📊 Objet complet:", jobDescription);
}

// Log au démarrage de l'extension
chrome.runtime.onInstalled.addListener(() => {
  console.log("🚀 LinkedIn Job Description Extractor installé");
});
