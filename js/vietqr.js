/**
 * VietQR API Integration
 * Handles QR code generation using VietQR.io API
 */

class VietQRService {
    constructor() {
        this.apiUrl = 'https://api.vietqr.io/v2/generate';
        this.bankAccounts = {
            'vcb-123456789': {
                bank: '970436', // VCB
                accountNo: '1234567890',
                accountName: 'NGUYEN VAN A'
            },
            'tcb-987654321': {
                bank: '970407', // Techcombank
                accountNo: '9876543210',
                accountName: 'NGUYEN VAN A'
            },
            'mb-456789123': {
                bank: '970422', // MBBank
                accountNo: '4567891230',
                accountName: 'NGUYEN VAN A'
            }
        };
    }

    /**
     * Generate VietQR code
     * @param {Object} params - QR parameters
     * @param {string} params.accountId - Bank account ID
     * @param {number} params.amount - Amount in VND
     * @param {string} params.description - Transaction description
     * @returns {Promise<string>} - QR code image URL
     */
    async generateQR({ accountId, amount, description }) {
        const account = this.bankAccounts[accountId];

        if (!account) {
            throw new Error('Invalid bank account selected');
        }

        if (!amount || amount <= 0) {
            throw new Error('Amount must be greater than 0');
        }

        const requestBody = {
            accountNo: account.accountNo,
            accountName: account.accountName,
            acqId: account.bank,
            amount: parseInt(amount),
            addInfo: description || 'VietQR Payment',
            format: 'text',
            template: 'compact'
        };

        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(`VietQR API error: ${response.status}`);
            }

            const data = await response.json();

            if (data.code === '00' && data.data && data.data.qrDataURL) {
                return data.data.qrDataURL;
            } else {
                throw new Error(data.desc || 'Failed to generate QR code');
            }
        } catch (error) {
            console.error('VietQR generation error:', error);
            throw new Error('Failed to connect to VietQR service. Please try again.');
        }
    }

    /**
     * Get bank account info
     * @param {string} accountId - Bank account ID
     * @returns {Object} - Bank account details
     */
    getBankAccount(accountId) {
        return this.bankAccounts[accountId];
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
     * Parse formatted amount back to number
     * @param {string} formattedAmount - Formatted amount string
     * @returns {number} - Parsed amount
     */
    parseAmount(formattedAmount) {
        return parseInt(formattedAmount.replace(/[^\d]/g, '')) || 0;
    }
}

// Export for use in other modules
window.VietQRService = VietQRService;
