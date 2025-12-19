(function() {
    console.clear();
    console.log("%c ☢️ NUCLEAR LOGGER ACTIVE: LOGGING EVERYTHING", "background: red; color: white; font-size: 16px; padding: 10px;");
    
    window.solution = '';

    // 1. Intercept FETCH
    const originalFetch = window.fetch;
    window.fetch = async function(...args) {
        const [resource] = args;
        const url = resource.toString();

        if (!url.includes("api/v2")) return;
        
        console.log(`%c 🌐 [FETCH] Started: ${url}`, "color: cyan");

        try {
            const response = await originalFetch.apply(this, args);
            const clone = response.clone();
            
            clone.text().then(text => {
                // Try to make it pretty if it's JSON
                try {
                    const json = JSON.parse(text);
                    console.group(`%c ✅ [FETCH] JSON Received: ${url}`, "color: lime");
                    console.log(json);
                    window.solution = json.solution;
                    console.groupEnd();
                } catch (e) {
                    // It's probably HTML or CSS, ignore details to save space
                    console.log(`%c 📄 [FETCH] Non-JSON Received: ${url}`, "color: gray");
                }
            });
            return response;
        } catch (err) {
            console.error(`❌ [FETCH] Failed: ${url}`, err);
            return Promise.reject(err);
        }
    };
})();