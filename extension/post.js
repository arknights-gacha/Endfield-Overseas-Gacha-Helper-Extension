window.onload = async () => {
    try {
        const data = await chrome.storage.session.get('authPayload');
        if (data.authPayload) {
            const { accountToken } = data.authPayload;
            
            // Clean up storage so we don't hold secrets longer than needed
            await chrome.storage.session.remove('authPayload');
            
            // Create a form dynamically
            const form = document.createElement('form');
            form.method = 'POST';
            // Use the live firebase app URL
            form.action = 'https://endfield-gacha.web.app/login';
            
            const methodField = document.createElement('input');
            methodField.type = 'hidden';
            methodField.name = 'method';
            methodField.value = 'accountToken';
            form.appendChild(methodField);
            
            const field = document.createElement('input');
            field.type = 'hidden';
            field.name = 'accountToken';
            field.value = accountToken;
            form.appendChild(field);
            
            document.body.appendChild(form);
            form.submit();
        } else {
            document.body.innerHTML = '<h2 style="color: #ff4444;">無效的授權資料，請重新使用擴充套件抓取。</h2>';
        }
    } catch (e) {
        document.body.innerHTML = `<h2 style="color: #ff4444;">錯誤：${e.message}</h2>`;
    }
};
