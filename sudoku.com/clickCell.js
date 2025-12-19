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