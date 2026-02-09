export async function translateText(text: string, targetLang: string = "tr"): Promise<string> {
    if (!text || text.length === 0) return text;

    try {
        console.log("Translating to:", targetLang);

        // Using Google Translate API via translate.googleapis.com (more reliable)
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;

        const response = await fetch(url);

        if (!response.ok) {
            console.error("Translation API error:", response.status);
            return text;
        }

        const data = await response.json();

        // Google Translate returns nested arrays: [[["translated", "original", null, null, 3]]]
        if (data && data[0] && Array.isArray(data[0])) {
            const translated = data[0].map((item: any) => item[0]).join('');
            console.log("Translation successful");
            return translated || text;
        }

        return text;
    } catch (error) {
        console.error("Translation error:", error);
        return text;
    }
}
