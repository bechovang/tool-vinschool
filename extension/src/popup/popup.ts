document.addEventListener('DOMContentLoaded', () => {
    const apiKeyInput = document.getElementById('apiKey') as HTMLInputElement;
    const saveButton = document.getElementById('saveButton') as HTMLButtonElement;
    const startButton = document.getElementById('startButton') as HTMLButtonElement;
    const statusText = document.getElementById('statusText') as HTMLDivElement;
  
    // Tải API key đã lưu
    chrome.storage.local.get(['geminiApiKey'], (result) => {
      if (result.geminiApiKey) {
        apiKeyInput.value = result.geminiApiKey;
        statusText.textContent = 'API Key đã được tải.';
      } else {
        statusText.textContent = 'Vui lòng nhập API Key.';
      }
    });
  
    // Lưu API Key
    saveButton.addEventListener('click', () => {
      const apiKey = apiKeyInput.value.trim();
      if (apiKey) {
        chrome.storage.local.set({ geminiApiKey: apiKey }, () => {
          statusText.textContent = 'API Key đã được lưu!';
          console.log('API Key saved.');
        });
      } else {
        statusText.textContent = 'API Key không được để trống.';
      }
    });
  
    // Bắt đầu giải (Chức năng tạm thời)
    startButton.addEventListener('click', async () => {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
      if (tab.id) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: () => {
            alert('Canvas AI Helper đã được kích hoạt!');
          }
        });
      }
    });
  });