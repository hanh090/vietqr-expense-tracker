/**
 * Google Sheets API Integration
 * Handles syncing transactions to Google Sheets
 */

class GoogleSheetsService {
    constructor() {
        // Google Sheets API configuration
        this.clientId = 'YOUR_CLIENT_ID'; // TODO: Replace with actual Client ID
        this.apiKey = 'YOUR_API_KEY'; // TODO: Replace with actual API Key
        this.spreadsheetId = '1Qjrw2LqXO0s2vH8R8_9I7_5Iap2XkT2qzA7BtsIS9yw';
        this.sheetName = 'Transactions'; // Sheet tab name
        this.discoveryDocs = ['https://sheets.googleapis.com/$discovery/rest?version=v4'];
        this.scopes = 'https://www.googleapis.com/auth/spreadsheets';

        this.isSignedIn = false;
        this.gapiLoaded = false;
        this.gisLoaded = false;
        this.tokenClient = null;
    }

    /**
     * Initialize Google API
     */
    async init() {
        // Load Google API scripts
        if (!document.querySelector('#gapi-script')) {
            await this.loadScript('https://apis.google.com/js/api.js', 'gapi-script');
        }
        if (!document.querySelector('#gis-script')) {
            await this.loadScript('https://accounts.google.com/gsi/client', 'gis-script');
        }

        // Initialize GAPI
        return new Promise((resolve, reject) => {
            gapi.load('client', async () => {
                try {
                    await gapi.client.init({
                        apiKey: this.apiKey,
                        discoveryDocs: this.discoveryDocs,
                    });
                    this.gapiLoaded = true;

                    // Initialize GIS (Google Identity Services)
                    this.tokenClient = google.accounts.oauth2.initTokenClient({
                        client_id: this.clientId,
                        scope: this.scopes,
                        callback: '', // Will be set during sign-in
                    });
                    this.gisLoaded = true;

                    resolve();
                } catch (error) {
                    reject(error);
                }
            });
        });
    }

    /**
     * Load external script
     */
    loadScript(src, id) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.id = id;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    /**
     * Sign in to Google
     */
    async signIn() {
        if (!this.gapiLoaded || !this.gisLoaded) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            this.tokenClient.callback = async (response) => {
                if (response.error !== undefined) {
                    reject(response);
                    return;
                }
                this.isSignedIn = true;
                resolve();
            };

            if (gapi.client.getToken() === null) {
                this.tokenClient.requestAccessToken({ prompt: 'consent' });
            } else {
                this.tokenClient.requestAccessToken({ prompt: '' });
            }
        });
    }

    /**
     * Sign out from Google
     */
    signOut() {
        const token = gapi.client.getToken();
        if (token !== null) {
            google.accounts.oauth2.revoke(token.access_token);
            gapi.client.setToken('');
            this.isSignedIn = false;
        }
    }

    /**
     * Sync transactions to Google Sheets
     * @param {Array} transactions - Array of transaction data
     */
    async syncTransactions(transactions) {
        if (!this.isSignedIn) {
            await this.signIn();
        }

        try {
            // Prepare data for Sheets
            const headers = [['Date', 'Category', 'Type', 'Amount', 'Description', 'Month']];
            const values = headers.concat(transactions);

            // Clear existing data and write new data
            await this.clearSheet();
            await this.appendData(values);

            return { success: true, count: transactions.length };
        } catch (error) {
            console.error('Sync error:', error);
            throw new Error('Failed to sync with Google Sheets');
        }
    }

    /**
     * Append data to sheet
     * @param {Array} values - 2D array of values
     */
    async appendData(values) {
        const request = {
            spreadsheetId: this.spreadsheetId,
            range: `${this.sheetName}!A1`,
            valueInputOption: 'USER_ENTERED',
            resource: { values }
        };

        const response = await gapi.client.sheets.spreadsheets.values.update(request);
        return response.result;
    }

    /**
     * Clear sheet data
     */
    async clearSheet() {
        const request = {
            spreadsheetId: this.spreadsheetId,
            range: `${this.sheetName}!A:Z`,
        };

        const response = await gapi.client.sheets.spreadsheets.values.clear(request);
        return response.result;
    }

    /**
     * Read data from sheet
     */
    async readData() {
        if (!this.isSignedIn) {
            await this.signIn();
        }

        const request = {
            spreadsheetId: this.spreadsheetId,
            range: `${this.sheetName}!A:F`,
        };

        const response = await gapi.client.sheets.spreadsheets.values.get(request);
        return response.result.values || [];
    }

    /**
     * Check if authenticated
     */
    isAuthenticated() {
        return this.isSignedIn;
    }
}

// Placeholder implementation for development
class GoogleSheetsServiceMock {
    constructor() {
        this.isSignedIn = false;
    }

    async init() {
        console.log('Google Sheets Mock: Initialized');
        return Promise.resolve();
    }

    async signIn() {
        console.log('Google Sheets Mock: Signed in');
        this.isSignedIn = true;
        return Promise.resolve();
    }

    signOut() {
        console.log('Google Sheets Mock: Signed out');
        this.isSignedIn = false;
    }

    async syncTransactions(transactions) {
        console.log('Google Sheets Mock: Syncing transactions', transactions);
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true, count: transactions.length });
            }, 1500);
        });
    }

    async readData() {
        console.log('Google Sheets Mock: Reading data');
        return Promise.resolve([]);
    }

    isAuthenticated() {
        return this.isSignedIn;
    }
}

// Use mock for development, real service for production
// Change this to GoogleSheetsService when ready to use real API
window.GoogleSheetsService = GoogleSheetsServiceMock;
