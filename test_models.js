const fs = require('fs');
const https = require('https');

const envLocal = fs.readFileSync('.env.local', 'utf8');
const keyMatch = envLocal.match(/GOOGLE_GENAI_API_KEY=(.+)/);
const apiKey = keyMatch ? keyMatch[1].trim() : null;

if (!apiKey) { console.log("No Key"); process.exit(1); }

const models = [
    'gemini-1.5-flash',
    'gemini-1.5-flash-001',
    'gemini-1.5-flash-002',
    'gemini-1.5-flash-8b',
    'gemini-1.5-pro',
    'gemini-1.5-pro-001',
    'gemini-1.5-pro-002',
    'gemini-pro',
    'gemini-1.0-pro',
    'gemini-2.0-flash-exp'
];

async function testModel(model) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const data = JSON.stringify({ contents: [{ parts: [{ text: "Hello" }] }] });

    return new Promise(resolve => {
        const req = https.request(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, res => {
            let body = '';
            res.on('data', c => body += c);
            res.on('end', () => {
                const status = res.statusCode;
                let message = body;
                if (status !== 200) {
                    try {
                        const err = JSON.parse(body);
                        message = (err.error?.message || body);
                    } catch (e) { message = body; }
                }
                resolve({ model, status, message: message.substring(0, 200) });
            });
        });
        req.on('error', (e) => resolve({ model, status: 'NET_ERROR', message: e.message }));
        req.write(data);
        req.end();
    });
}

(async () => {
    const results = [];
    console.log("Testing...");
    for (const m of models) {
        results.push(await testModel(m));
    }
    fs.writeFileSync('results.json', JSON.stringify(results, null, 2));
    console.log("Done.");
})();
