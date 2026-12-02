const form = document.getElementById('textForm');
const input = document.getElementById('textInput');
const output = document.getElementById('generatedText');
const button = document.getElementById('generateBtn');

form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const prompt = input.value.trim();
    if (!prompt || prompt.length > 8000) {
        M.toast({ html: 'Enter a prompt of 1–8000 characters.' });
        return;
    }
    button.disabled = true;
    output.textContent = 'Generating text...';
    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });
        if (!(response.headers.get('content-type') || '').includes('application/json')) {
            output.textContent = 'Backend returned HTTP ' + response.status + ' instead of JSON. Check deployment routing.';
            return;
        }
        const data = await response.json();
        if (!response.ok || typeof data.text !== 'string') {
            output.textContent = data.error || 'Unable to generate text.';
            return;
        }
        output.style.whiteSpace = 'pre-wrap';
        output.textContent = data.text.replace(/\*{2}/g, '');
    } catch {
        output.textContent = 'Unable to connect. Please try again.';
    } finally {
        button.disabled = false;
    }
});
