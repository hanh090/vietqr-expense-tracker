/**
 * VietQR Expense Tracker - Main Application
 * Orchestrates all UI interactions and business logic
 */

class VietQRApp {
    constructor() {
        this.vietqr = new VietQRService();
        this.storage = new StorageService();
        this.sheets = new GoogleSheetsService();

        this.selectedCategory = null;
        this.currentMonth = new Date().toISOString().slice(0, 7);

        this.init();
    }

    /**
     * Initialize application
     */
    init() {
        this.setupEventListeners();
        this.setupCustomCursor();
        this.loadTransactions();
        this.updateMonthlySummary();
        this.updateMonthDisplay();
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Category selection
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectCategory(e.currentTarget));
        });

        // Quick amount buttons
        document.querySelectorAll('.quick-amount-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectQuickAmount(e.currentTarget));
        });

        // Amount input formatting
        const amountInput = document.getElementById('amount');
        amountInput.addEventListener('input', (e) => this.formatAmountInput(e.target));

        // Form submission
        document.getElementById('qrForm').addEventListener('submit', (e) => this.handleGenerateQR(e));

        // Download QR
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadQR());

        // Sync button
        document.getElementById('syncBtn').addEventListener('click', () => this.syncToSheets());

        // Month navigation
        document.getElementById('prevMonth').addEventListener('click', () => this.navigateMonth(-1));
        document.getElementById('nextMonth').addEventListener('click', () => this.navigateMonth(1));
    }

    /**
     * Setup custom cursor
     */
    setupCustomCursor() {
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');

        let mouseX = 0;
        let mouseY = 0;
        let followerX = 0;
        let followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        // Smooth follower animation
        const animateFollower = () => {
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';

            requestAnimationFrame(animateFollower);
        };
        animateFollower();
    }

    /**
     * Select category
     */
    selectCategory(btn) {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        this.selectedCategory = {
            key: btn.dataset.category,
            type: btn.dataset.type
        };
    }

    /**
     * Select quick amount
     */
    selectQuickAmount(btn) {
        const amount = btn.dataset.amount;
        const input = document.getElementById('amount');
        input.value = this.formatNumber(amount);
    }

    /**
     * Format amount input with thousand separators
     */
    formatAmountInput(input) {
        let value = input.value.replace(/\D/g, '');
        input.value = this.formatNumber(value);
    }

    /**
     * Format number with thousand separators
     */
    formatNumber(num) {
        if (!num) return '';
        return parseInt(num).toLocaleString('vi-VN');
    }

    /**
     * Parse formatted number back to integer
     */
    parseNumber(str) {
        return parseInt(str.replace(/\D/g, '')) || 0;
    }

    /**
     * Handle QR generation form submission
     */
    async handleGenerateQR(e) {
        e.preventDefault();

        if (!this.selectedCategory) {
            this.showToast('Please select a transaction category', 'error');
            return;
        }

        const formData = new FormData(e.target);
        const amount = this.parseNumber(formData.get('amount'));
        const description = formData.get('description');
        const accountId = formData.get('bankAccount');

        if (!accountId) {
            this.showToast('Please select a bank account', 'error');
            return;
        }

        if (amount <= 0) {
            this.showToast('Please enter a valid amount', 'error');
            return;
        }

        try {
            this.showLoading(true);

            // Generate QR code
            const qrDataUrl = await this.vietqr.generateQR({
                accountId,
                amount,
                description: description || this.storage.getCategoryInfo(this.selectedCategory.key).name
            });

            // Display QR code
            this.displayQR(qrDataUrl, amount, description);

            // Save transaction
            const transaction = this.storage.saveTransaction({
                category: this.selectedCategory.key,
                amount,
                description,
                accountId
            });

            // Update UI
            this.loadTransactions();
            this.updateMonthlySummary();

            this.showToast('QR code generated successfully!', 'success');
        } catch (error) {
            console.error('QR generation error:', error);
            this.showToast(error.message || 'Failed to generate QR code', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Display QR code
     */
    displayQR(qrDataUrl, amount, description) {
        const qrImage = document.getElementById('qrImage');
        const qrPlaceholder = document.querySelector('.qr-placeholder');
        const qrInfo = document.getElementById('qrInfo');
        const downloadBtn = document.getElementById('downloadBtn');

        qrImage.src = qrDataUrl;
        qrImage.style.display = 'block';
        qrPlaceholder.style.display = 'none';
        qrInfo.style.display = 'block';
        downloadBtn.style.display = 'flex';

        document.getElementById('qrAmountDisplay').textContent = this.vietqr.formatAmount(amount);
        document.getElementById('qrDescriptionDisplay').textContent = description || 'No description';

        this.currentQRUrl = qrDataUrl;
    }

    /**
     * Download QR code
     */
    downloadQR() {
        if (!this.currentQRUrl) return;

        const link = document.createElement('a');
        link.href = this.currentQRUrl;
        link.download = `vietqr_${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showToast('QR code downloaded', 'success');
    }

    /**
     * Load and display transactions
     */
    loadTransactions() {
        const transactions = this.storage.getTransactionsByMonth(this.currentMonth);
        const container = document.getElementById('transactionsList');

        if (transactions.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="30" stroke="currentColor" stroke-width="2" opacity="0.2"/>
                        <path d="M30 40H50M40 30V50" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.3"/>
                    </svg>
                    <p>No transactions yet</p>
                </div>
            `;
            return;
        }

        // Sort by date descending
        transactions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        container.innerHTML = transactions.map(t => {
            const category = this.storage.getCategoryInfo(t.category);
            const sign = t.type === 'in' ? '+' : '-';

            return `
                <div class="transaction-item type-${t.type}">
                    <div class="transaction-icon">${category?.icon || '💰'}</div>
                    <div class="transaction-details">
                        <div class="transaction-category">${category?.name || t.category}</div>
                        ${t.description ? `<div class="transaction-description">${t.description}</div>` : ''}
                        <div class="transaction-date">${t.date}</div>
                    </div>
                    <div class="transaction-amount type-${t.type}">
                        ${sign}${this.storage.formatAmount(t.amount)}
                    </div>
                </div>
            `;
        }).join('');
    }

    /**
     * Update monthly summary
     */
    updateMonthlySummary() {
        const summary = this.storage.getMonthlySummary(this.currentMonth);

        document.getElementById('totalIn').textContent = this.storage.formatAmount(summary.totalIn);
        document.getElementById('totalOut').textContent = this.storage.formatAmount(summary.totalOut);
        document.getElementById('netAmount').textContent = this.storage.formatAmount(summary.net);
        document.getElementById('monthlyBalance').textContent = this.storage.formatAmount(summary.net);

        // Category breakdown
        const breakdownContainer = document.getElementById('categoryBreakdown');
        const breakdownEntries = Object.entries(summary.categoryBreakdown);

        if (breakdownEntries.length === 0) {
            breakdownContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No transactions yet</p>';
            return;
        }

        breakdownContainer.innerHTML = breakdownEntries.map(([key, data]) => `
            <div class="category-breakdown-item">
                <span class="category-breakdown-label">
                    ${data.icon} ${data.name} (${data.count})
                </span>
                <span class="category-breakdown-amount">
                    ${this.storage.formatAmount(data.total)}
                </span>
            </div>
        `).join('');
    }

    /**
     * Navigate months
     */
    navigateMonth(direction) {
        const [year, month] = this.currentMonth.split('-').map(Number);
        const date = new Date(year, month - 1 + direction, 1);
        this.currentMonth = date.toISOString().slice(0, 7);

        this.updateMonthDisplay();
        this.loadTransactions();
        this.updateMonthlySummary();
    }

    /**
     * Update month display
     */
    updateMonthDisplay() {
        const [year, month] = this.currentMonth.split('-').map(Number);
        const date = new Date(year, month - 1, 1);
        const monthName = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        document.getElementById('currentMonth').textContent = monthName;
    }

    /**
     * Sync to Google Sheets
     */
    async syncToSheets() {
        try {
            this.showLoading(true);

            const transactions = this.storage.getTransactionsForSheets();

            if (transactions.length === 0) {
                this.showToast('No transactions to sync', 'error');
                return;
            }

            const result = await this.sheets.syncTransactions(transactions);

            if (result.success) {
                this.showToast(`Synced ${result.count} transactions to Google Sheets`, 'success');
            }
        } catch (error) {
            console.error('Sync error:', error);
            this.showToast(error.message || 'Failed to sync with Google Sheets', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Show loading overlay
     */
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }

    /**
     * Show toast notification
     */
    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icon = type === 'success' ? '✓' : '✗';

        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
        `;

        container.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new VietQRApp();
});
