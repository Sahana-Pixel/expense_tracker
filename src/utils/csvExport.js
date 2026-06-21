/**
 * Exports transactions list to a CSV file and triggers a browser download.
 * 
 * @param {Array} transactions - The array of transactions to export.
 */
export function exportToCSV(transactions) {
  if (!transactions || transactions.length === 0) {
    alert("No transactions available to export.");
    return;
  }

  // Define headers
  const headers = ['Date', 'Description', 'Type', 'Category', 'Amount (₹)'];

  // Convert transactions to CSV rows
  const csvRows = transactions.map((t) => {
    // Escape double quotes and commas in description
    const cleanDescription = `"${t.description.replace(/"/g, '""')}"`;
    const cleanCategory = `"${t.category.replace(/"/g, '""')}"`;
    const typeLabel = t.type === 'added' ? 'Income (Money Added)' : 'Expense (Money Spent)';
    
    return [
      t.date,
      cleanDescription,
      typeLabel,
      cleanCategory,
      t.amount
    ].join(',');
  });

  // Combine headers and rows
  const csvContent = [headers.join(','), ...csvRows].join('\n');

  // Create a Blob with UTF-8 encoding
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  // Create temporary link and click it to trigger download
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Expense_Report_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
