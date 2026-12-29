// A data table with every cell type, for trying the keyboard by hand.
const table = {
  title: 'Stock',
  columns: [
    { id: 'c1', name: 'Item', type: 'text' },
    { id: 'c2', name: 'Count', type: 'number' },
    { id: 'c3', name: 'Status', type: 'select', options: [{ id: 'o1', label: 'In stock', color: 'green' }, { id: 'o2', label: 'Ordered', color: 'blue' }] },
    { id: 'c4', name: 'Checked', type: 'checkbox' },
    { id: 'c5', name: 'Due', type: 'date' },
    { id: 'c6', name: 'Link', type: 'url' },
  ],
  rows: [
    { id: 'r1', cells: { c1: 'Paper', c2: 40, c3: 'o1', c4: true, c5: '2026-12-14', c6: 'https://example.com/paper' } },
    { id: 'r2', cells: { c1: 'Ink', c2: 6, c3: 'o2' } },
    { id: 'r3', cells: { c1: 'Staples', c2: 500 } },
  ],
}

export const keysSample = `# Keyboard test

Click the first **Item** cell, then try:

- **Tab** and **Shift+Tab**: move between cells. Tab at the end of a row goes to the next row.
- Type, then **Tab**: the value is saved and you stay in the table.
- Type, then **Enter**: saved, and you stay in the cell.
- Type, then **Escape**: the old value comes back.
- **Enter** on a Status cell: type a new name and press Enter to create it.
- **Space** on a checkbox.

\`\`\`table
${JSON.stringify(table)}
\`\`\`

The end.
`
