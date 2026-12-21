// Formats a primes multiplication table for the console, e.g. for [2, 3, 5]:
//
//       2  3  5
//    ┌─────────
//  2 │  4  6 10
//  3 │  6  9 15
//  5 │ 10 15 25
export const formatTable = (primes, products) => {
    if (primes.length === 0) {
        return '';
    }

    // Each cell is as wide as the largest value in the table (the bottom right value)
    const largestPrime = primes[primes.length - 1];
    const cellWidth = String(largestPrime * largestPrime).length;

    // Turns numbers into strings of cellwidth characters adding spaces to columns are aligned
    const padToCellWidth = (value) => {
        const text = String(value);
        return text.padStart(cellWidth);
    }
    // Turns list of numbers into a string of aligned cells with a space between columns
    const formatCells = (values) => {
        const cells = values.map((value) => ' ' + padToCellWidth(value));
        return cells.join('');
    }

    // Header line, a blank space above the row labels
    const blankLabel = ' '.repeat(cellWidth);
    const header = blankLabel + '  ' + formatCells(primes);

    // Separator line
    const lineLength = primes.length * (cellWidth + 1);
    const separator = blankLabel + ' ┌' + '─'.repeat(lineLength);

    const rows = products.map((rowProducts, rowIndex) => {
        const rowLabel = padToCellWidth(primes[rowIndex]);
        return rowLabel + ' │' + formatCells(rowProducts);
    })

    const lines = [header, separator, ...rows];
    return lines.join('\n');
};

