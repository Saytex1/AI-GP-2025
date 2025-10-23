// Content script pour extraire le contenu de la page

// Écouter les messages depuis le popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractContent') {
    try {
      const content = extractPageContent();
      sendResponse({ content });
    } catch (error) {
      sendResponse({ error: error.message });
    }
  }
  return true; // Indique qu'on va répondre de manière asynchrone
});

// Fonction pour extraire le contenu de la page
function extractPageContent() {
  // Nettoyer le texte
  const cleanText = (text) => {
    return text
      .replace(/\s+/g, ' ')  // Remplacer les espaces multiples
      .replace(/\n+/g, '\n') // Remplacer les sauts de ligne multiples
      .trim();
  };

  // Essayer d'extraire le contenu principal de différentes manières
  let content = '';

  // 1. Chercher des sélecteurs communs pour les offres d'emploi
  const jobSelectors = [
    'article',
    '[role="main"]',
    'main',
    '.job-description',
    '.job-details',
    '.job-content',
    '#job-description',
    '#job-details',
    '.description',
    '.offer-description',
    '.post-content',
    '.content'
  ];

  for (const selector of jobSelectors) {
    const element = document.querySelector(selector);
    if (element) {
      content = element.innerText;
      if (content.length > 200) { // Si on a un contenu substantiel
        break;
      }
    }
  }

  // 2. Si aucun sélecteur spécifique ne fonctionne, extraire le body
  if (!content || content.length < 200) {
    content = document.body.innerText;
  }

  // 3. Nettoyer le contenu
  content = cleanText(content);

  // 4. Extraire également des métadonnées si disponibles
  const metadata = {
    title: document.title,
    url: window.location.href,
    description: document.querySelector('meta[name="description"]')?.content || '',
    keywords: document.querySelector('meta[name="keywords"]')?.content || ''
  };

  // 5. Construire le contenu final avec métadonnées
  let finalContent = `TITRE DE LA PAGE: ${metadata.title}\n`;
  finalContent += `URL: ${metadata.url}\n`;
  if (metadata.description) {
    finalContent += `DESCRIPTION: ${metadata.description}\n`;
  }
  finalContent += `\n--- CONTENU DE L'OFFRE ---\n\n${content}`;

  // 6. Limiter la taille si nécessaire (pour éviter de dépasser les limites de l'API)
  const maxLength = 15000; // ~15000 caractères max
  if (finalContent.length > maxLength) {
    finalContent = finalContent.substring(0, maxLength) + '\n\n[Contenu tronqué...]';
  }

  return finalContent;
}

// Injecter un indicateur visuel lorsque l'extension est active
function showExtractionIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'cv-optimizer-indicator';
  indicator.innerHTML = '📄 Extension CV Optimiseur active';
  indicator.style.cssText = `
    position: fixed;
    top: 10px;
    right: 10px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-family: 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 600;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    animation: slideIn 0.3s ease-out;
  `;

  // Ajouter l'animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  document.body.appendChild(indicator);

  // Retirer l'indicateur après 3 secondes
  setTimeout(() => {
    indicator.style.animation = 'slideIn 0.3s ease-out reverse';
    setTimeout(() => indicator.remove(), 300);
  }, 3000);
}

// Afficher l'indicateur au chargement de la page
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(showExtractionIndicator, 500);
  });
} else {
  setTimeout(showExtractionIndicator, 500);
}

