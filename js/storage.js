/**
 * Local Storage Service
 * Manages transaction storage and retrieval
 */

class StorageService {
    constructor() {
        this.storageKey = 'vietqr_transactions';
        this.categories = {
            cleaning: { name: 'Cleaning Service', icon: '🧹', type: 'out' },
            rent: { name: 'Rent House', icon: '🏠', type: 'out' },
            management: { name: 'Management Fee', icon: '🔧', type: 'out' },
            rental1: { name: 'Rental - House 1', icon: '🏘️', type: 'in' },
            rental2: { name: 'Rental - House 2', icon: '🏘️', type: 'in' }
        };
    }

    /**
     * Save a new transaction
     * @param {Object} transaction - Transaction data
     * @returns {Object} - Saved transaction with ID
     */
    saveTransaction(transaction) {
        const transactions = this.getTransactions();

        const newTransaction = {
            id: this.generateId(),
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString('vi-VN'),
            category: transaction.category,
            type: this.categories[transaction.category]?.type || 'out',
            amount: parseInt(transaction.amount),
            description: transaction.description || '',
            accountId: transaction.accountId,
            month: new Date().toISOString().slice(0, 7) // YYYY-MM format
        };

        transactions.push(newTransaction);
        localStorage.setItem(this.storageKey, JSON.stringify(transactions));

        return newTransaction;
    }

    /**
     * Get all transactions
     * @returns {Array} - Array of transactions
     */
    getTransactions() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    /**
     * Get transactions for a specific month
     * @param {string} month - Month in YYYY-MM format
     * @returns {Array} - Filtered transactions
     */
    getTransactionsByMonth(month) {
        const transactions = this.getTransactions();
        return transactions.filter(t => t.month === month);
    }

    /**
     * Get transactions for current month
     * @returns {Array} - Current month transactions
     */
    getCurrentMonthTransactions() {
        const currentMonth = new Date().toISOString().slice(0, 7);
        return this.getTransactionsByMonth(currentMonth);
    }

    /**
     * Calculate monthly summary
     * @param {string} month - Month in YYYY-MM format (optional, defaults to current)
     * @returns {Object} - Summary with totals
     */
    getMonthlySummary(month) {
        if (!month) {
            month = new Date().toISOString().slice(0, 7);
        }

        const transactions = this.getTransactionsByMonth(month);

        const summary = {
            totalIn: 0,
            totalOut: 0,
            net: 0,
            categoryBreakdown: {},
            transactionCount: transactions.length
        };

        transactions.forEach(transaction => {
            const amount = transaction.amount;

            if (transaction.type === 'in') {
                summary.totalIn += amount;
            } else {
                summary.totalOut += amount;
            }

            // Category breakdown
            const categoryKey = transaction.category;
            if (!summary.categoryBreakdown[categoryKey]) {
                summary.categoryBreakdown[categoryKey] = {
                    name: this.categories[categoryKey]?.name || categoryKey,
                    icon: this.categories[categoryKey]?.icon || '💰',
                    type: transaction.type,
                    total: 0,
                    count: 0
                };
            }
            summary.categoryBreakdown[categoryKey].total += amount;
            summary.categoryBreakdown[categoryKey].count += 1;
        });

        summary.net = summary.totalIn - summary.totalOut;

        return summary;
    }

    /**
     * Delete a transaction
     * @param {string} id - Transaction ID
     * @returns {boolean} - Success status
     */
    deleteTransaction(id) {
        const transactions = this.getTransactions();
        const filtered = transactions.filter(t => t.id !== id);

        if (filtered.length < transactions.length) {
            localStorage.setItem(this.storageKey, JSON.stringify(filtered));
            return true;
        }

        return false;
    }

    /**
     * Clear all transactions
     */
    clearAllTransactions() {
        localStorage.removeItem(this.storageKey);
    }

    /**
     * Get category info
     * @param {string} categoryKey - Category key
     * @returns {Object} - Category details
     */
    getCategoryInfo(categoryKey) {
        return this.categories[categoryKey] || null;
    }

    /**
     * Generate unique ID
     * @returns {string} - Unique ID
     */
    generateId() {
        return `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Format amount with VND currency
     * @param {number} amount - Amount to format
     * @returns {string} - Formatted amount
     */
    formatAmount(amount) {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    }

    /**
     * Get available months with transactions
     * @returns {Array} - Array of month strings
     */
    getAvailableMonths() {
        const transactions = this.getTransactions();
        const months = [...new Set(transactions.map(t => t.month))];
        return months.sort().reverse();
    }

    /**
     * Export transactions to CSV
     * @returns {string} - CSV data
     */
    exportToCSV() {
        const transactions = this.getTransactions();

        const headers = ['Date', 'Category', 'Type', 'Amount', 'Description', 'Month'];
        const rows = transactions.map(t => [
            t.date,
            this.categories[t.category]?.name || t.category,
            t.type,
            t.amount,
            t.description,
            t.month
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        return csvContent;
    }

    /**
     * Get transactions in Google Sheets format
     * @returns {Array} - Array of arrays for Sheets
     */
    getTransactionsForSheets() {
        const transactions = this.getTransactions();

        return transactions.map(t => [
            t.date,
            this.categories[t.category]?.name || t.category,
            t.type,
            t.amount,
            t.description,
            t.month
        ]);
    }
}

// Export for use in other modules
window.StorageService = StorageService;
