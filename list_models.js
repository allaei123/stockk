require('dotenv').config({ path: '.env.local' });

async function list() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return;

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

    console.log(`Listing models for key...`);
    try {
        const resp = await fetch(url);
        const data = await resp.json();
        console.log(`Status: ${resp.status}`);
        if (data.models) {
            console.log("Models found:");
            data.models.forEach(m => console.log(` - ${m.name} (${m.supportedGenerationMethods})`));
        } else {
            console.log("No models listed. Response:", JSON.stringify(data));
        }
    } catch (e) {
        console.log(`Error: ${e.message}`);
    }
}

list();
