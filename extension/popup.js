document.addEventListener('DOMContentLoaded', async () => {
    const fetchBtn = document.getElementById('fetchBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const statusDiv = document.getElementById('status');

    // Always pre-query the active tab to simplify the UI state
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab && tab.url.includes('gryphline.com')) {
            fetchBtn.style.display = 'none';
            analyzeBtn.style.display = 'block';
        } else {
            fetchBtn.style.display = 'block';
            analyzeBtn.style.display = 'none';
        }
    } catch (e) {
        // Fallback
        fetchBtn.style.display = 'none';
        analyzeBtn.style.display = 'block';
    }

    fetchBtn.addEventListener('click', () => {
        chrome.tabs.create({ url: 'https://user.gryphline.com/' });
    });

    analyzeBtn.addEventListener('click', async () => {
        statusDiv.style.color = '#e0e0e0';
        statusDiv.innerText = '正在獲取授權資訊...';
        
        try {
            // Query the active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (!tab || !tab.url.includes('gryphline.com')) {
                statusDiv.style.color = '#ff4444';
                statusDiv.innerText = '錯誤：請確定當前頁面位於 gryphline.com 官網！';
                return;
            }

            // Execute script to fetch account_token directly
            const injectionResults = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: async () => {
                    try {
                        const res = await fetch("https://web-api.gryphline.com/cookie_store/account_token", { credentials: "include" });
                        const data = await res.json();
                        return data;
                    } catch (e) {
                        return null;
                    }
                }
            });

            const data = injectionResults[0].result;
            const token = data?.data?.content;
            if (!token) {
                statusDiv.style.color = '#ff4444';
                statusDiv.innerText = '錯誤：找不到 account_token。請確認是否已登入官網。';
                return;
            }

            // Save to chrome.storage.session
            await chrome.storage.session.set({
                authPayload: {
                    accountToken: JSON.stringify(data)
                }
            });

            statusDiv.style.color = '#10d1fe';
            statusDiv.innerText = '獲取成功！正在導向分析頁面...';

            // Open post.html in a new tab
            chrome.tabs.create({ url: chrome.runtime.getURL("post.html") });

        } catch (e) {
            statusDiv.style.color = '#ff4444';
            statusDiv.innerText = '發生錯誤：' + e.message;
        }
    });

});
