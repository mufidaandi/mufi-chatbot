/**
 * Parse bot response for navigation commands
 * Returns: { text: string, navigation?: string }
 */
export function parseResponse(response) {
  const navigationRegex = /\[NAVIGATE:(\w+)\]/g;
  let navigation = null;
  
  // Extract navigation command
  const match = navigationRegex.exec(response);
  if (match) {
    navigation = match[1];
  }
  
  // Remove navigation commands from visible text
  const text = response.replace(navigationRegex, '').trim();
  
  return { text, navigation };
}

/**
 * Navigate to a section on the portfolio
 * Works when embedded in the portfolio site
 */
export function navigateToSection(sectionId) {
  // Check if we're embedded in the portfolio
  if (window.parent !== window) {
    // We're in an iframe - send message to parent
    window.parent.postMessage({ type: 'MUFI_NAVIGATE', section: sectionId }, '*');
  } else {
    // We're on the standalone demo page - try direct navigation
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Not embedded and section doesn't exist - show helpful message
      console.log(`Navigation to "${sectionId}" - This feature works when embedded in the portfolio.`);
      // Open portfolio in new tab as fallback
      const portfolioUrl = 'https://heymufi.com';
      window.open(`${portfolioUrl}#${sectionId}`, '_blank');
    }
  }
}

/**
 * Save chat history to session storage
 */
export function saveChatHistory(messages) {
  try {
    sessionStorage.setItem('mufi-chat-history', JSON.stringify(messages));
  } catch (e) {
    console.warn('Could not save chat history:', e);
  }
}

/**
 * Load chat history from session storage
 */
export function loadChatHistory() {
  try {
    const saved = sessionStorage.getItem('mufi-chat-history');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.warn('Could not load chat history:', e);
    return [];
  }
}
