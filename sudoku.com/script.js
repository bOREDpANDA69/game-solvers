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

function clickCell(row, col) {
    // 1. Get the canvas element
    const game = document.getElementById('game');
    const canvas = game.children[0];
    if (!canvas) {
        console.error("Canvas not found!");
        return;
    }

    // 2. Get the canvas position and size on the screen
    // We use getBoundingClientRect() because it gives us the size 
    // exactly as the user sees it (500x500), not the internal resolution (2000x2000).
    const rect = canvas.getBoundingClientRect();

    // 3. Calculate the size of one single cell
    const cellWidth = rect.width / 9;
    const cellHeight = rect.height / 9;

    // 4. Calculate the X and Y coordinates for the CENTER of the target cell
    // We add rect.left/rect.top to account for where the canvas sits on the page
    const x = rect.left + (col * cellWidth) + (cellWidth / 2);
    const y = rect.top + (row * cellHeight) + (cellHeight / 2);

    console.log(`🎯 Clicking Cell [${row}, ${col}] at (${Math.round(x)}, ${Math.round(y)})`);

    // 5. Create and dispatch the click events
    // Some games listen for 'mousedown', others for 'mouseup' or 'click'.
    // We send all three to be safe.
    const eventOptions = {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX: x,
        clientY: y
    };

    canvas.dispatchEvent(new MouseEvent('mousedown', eventOptions));
    canvas.dispatchEvent(new MouseEvent('mouseup', eventOptions));
    canvas.dispatchEvent(new MouseEvent('click', eventOptions));
}

function pressKey(key) {
    // Map of keys to their legacy numeric KeyCodes (just in case the game uses them)
    const keyMap = {
        'ArrowLeft': 37,
        'ArrowUp': 38,
        'ArrowRight': 39,
        'ArrowDown': 40,
        // Numbers for filling cells
        '1': 49, '2': 50, '3': 51, 
        '4': 52, '5': 53, '6': 54, 
        '7': 55, '8': 56, '9': 57,
        'Backspace': 8,
        'Delete': 46
    };

    const keyCode = keyMap[key] || 0;

    const eventOptions = {
        key: key,
        code: key,
        keyCode: keyCode,
        which: keyCode,
        bubbles: true,      // Crucial: lets the event bubble up to the window
        cancelable: true,
        view: window
    };

    // 1. Dispatch KeyDown (Usually triggers the action)
    document.dispatchEvent(new KeyboardEvent('keydown', eventOptions));

    // 2. Dispatch KeyUp (Completes the press)
    document.dispatchEvent(new KeyboardEvent('keyup', eventOptions));
    
    console.log(`⌨️ Pressed: ${key}`);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function solve() {
    clickCell(0, 0);
    const solution = window.solution;
    cellCount = 0
    rowCount = 1
    
    for (cell of solution) {
        pressKey(cell);
        await sleep(100);
        pressKey('ArrowRight');
        await sleep(100);
        cellCount += 1;
        
        if (cellCount == 9) {
            clickCell(rowCount, 0);
            await sleep(100);
            cellCount = 0
            rowCount += 1
        }
    }
}