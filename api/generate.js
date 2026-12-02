function json(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
}

export default async function generate(req, res) {
    if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed.' });
    if (!req.headers['content-type']?.startsWith('application/json')) {
        return json(res, 415, { error: 'Expected JSON.' });
    }
    let body = req.body;
    if (body === undefined) body = '';
    try {
        if (req.body === undefined) for await (const chunk of req) {
            body += chunk;
            if (Buffer.byteLength(body) > 32768) return json(res, 413, { error: 'Request too large.' });
        }
        if (Buffer.isBuffer(body)) body = body.toString('utf8');
        if (typeof body === 'string') body = JSON.parse(body);
        if (Buffer.byteLength(JSON.stringify(body) || '') > 32768) return json(res, 413, { error: 'Request too large.' });
    } catch {
        return json(res, 400, { error: 'Invalid JSON.' });
    }
    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    if (!prompt || prompt.length > 8000) return json(res, 400, { error: 'Enter a prompt of 1–8000 characters.' });
    const key = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || 'gemini-4-hydrogen';
    if (!key) return json(res, 503, { error: 'Gemini API key is not configured on the server.' });
    try {
        const response = await fetch(
            'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 2048 } }),
                signal: AbortSignal.timeout(30000)
            }
        );
        if (!response.ok) {
            console.error('Gemini HTTP status:', response.status);
            return json(res, response.status === 429 ? 429 : 502, { error: 'Gemini request failed. Check model availability, API key and quota.' });
        }
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.filter(part => !part.thought && typeof part.text === 'string').map(part => part.text).join('');
        if (!text) return json(res, 502, { error: 'Gemini returned no text.' });
        return json(res, 200, { text });
    } catch {
        return json(res, 502, { error: 'Unable to reach Gemini. Please try again.' });
    }
}
