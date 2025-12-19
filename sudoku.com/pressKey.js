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