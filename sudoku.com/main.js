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
        await sleep(2000);
        pressKey('ArrowRight');
        await sleep(2000);
        cellCount += 1;
        
        if (cellCount == 9) {
            clickCell(rowCount, 0);
            await sleep(2000);
            cellCount = 0
            rowCount += 1
        }
    }
}