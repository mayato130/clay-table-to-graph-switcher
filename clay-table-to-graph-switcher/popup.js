// popup.js - Clay Table to Graph Switcher

document.addEventListener('DOMContentLoaded', async () => {
  const switchButton = document.getElementById('switchButton');
  const errorDiv = document.getElementById('error');
  const successDiv = document.getElementById('success');
  
  // Get current tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const url = tab.url;
  
  // Check if we're on a Clay page
  if (!url || !url.includes('app.clay.com')) {
    showError('⚠️ Please open a Clay page to use this extension');
    switchButton.disabled = true;
    return;
  }
  
  // Check if URL contains /tables/ or /graphs/
  const isTablePage = url.includes('/tables/');
  const isGraphPage = url.includes('/graphs/');
  
  if (!isTablePage && !isGraphPage) {
    showError('⚠️ This page is not a Clay table or graph page');
    switchButton.disabled = true;
    return;
  }
  
  // Update button text based on current page
  if (isTablePage) {
    switchButton.innerHTML = '<span class="icon">📊</span>Switch to Graph View';
  } else if (isGraphPage) {
    switchButton.innerHTML = '<span class="icon">📋</span>Switch to Table View';
  }
  
  // Handle button click
  switchButton.addEventListener('click', async () => {
    try {
      let newUrl;
      
      if (isTablePage) {
        // Convert /tables/ to /graphs/
        newUrl = url.replace('/tables/', '/graphs/');
      } else if (isGraphPage) {
        // Convert /graphs/ to /tables/
        newUrl = url.replace('/graphs/', '/tables/');
      }
      
      // Navigate to the new URL
      await chrome.tabs.update(tab.id, { url: newUrl });
      
      // Show success message
      showSuccess('✅ Switching view...');
      
      // Close popup after a short delay
      setTimeout(() => {
        window.close();
      }, 500);
      
    } catch (err) {
      console.error('Switch error:', err);
      showError('❌ Error switching view. Please try again.');
    }
  });
});

function showError(message) {
  const errorDiv = document.getElementById('error');
  const successDiv = document.getElementById('success');
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
  successDiv.style.display = 'none';
}

function showSuccess(message) {
  const successDiv = document.getElementById('success');
  const errorDiv = document.getElementById('error');
  successDiv.textContent = message;
  successDiv.style.display = 'block';
  errorDiv.style.display = 'none';
}

