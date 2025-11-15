# 🌿 VietQR Flow - Expense Tracker

A beautifully designed VietQR code generator and expense tracking application with Vietnamese Financial Modernism aesthetics.

## ✨ Features

- 🎨 **Stunning Design**: Dark jade + gold color scheme with brutalist typography
- 💳 **VietQR Generation**: Generate bank QR codes instantly using VietQR.io API
- 📊 **Expense Tracking**: Track income and expenses across multiple categories
- 📅 **Monthly Reports**: View monthly summaries and transaction history
- ☁️ **Google Sheets Sync**: Sync transactions to Google Sheets automatically
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/vietqr-expense-tracker.git
cd vietqr-expense-tracker
```

### 2. Configure Bank Accounts

Edit `js/vietqr.js` and update the `bankAccounts` object with your actual bank details:

```javascript
this.bankAccounts = {
    'vcb-123456789': {
        bank: '970436', // Bank code
        accountNo: 'YOUR_ACCOUNT_NUMBER',
        accountName: 'YOUR_ACCOUNT_NAME'
    },
    // Add more accounts as needed
};
```

### 3. Setup Google Sheets Integration (Optional)

To enable Google Sheets syncing:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google Sheets API**
4. Create credentials (OAuth 2.0 Client ID for Web Application)
5. Add your GitHub Pages URL to authorized JavaScript origins
6. Copy the Client ID and API Key
7. Update `js/sheets.js`:

```javascript
this.clientId = 'YOUR_CLIENT_ID';
this.apiKey = 'YOUR_API_KEY';
```

8. Change the service import to use the real service:

```javascript
window.GoogleSheetsService = GoogleSheetsService; // Instead of GoogleSheetsServiceMock
```

### 4. Update Spreadsheet ID

Update your Google Sheets spreadsheet ID in `js/sheets.js`:

```javascript
this.spreadsheetId = 'YOUR_SPREADSHEET_ID';
```

You can find the spreadsheet ID in the URL:
`https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`

### 5. Deploy to GitHub Pages

1. Push your code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vietqr-expense-tracker.git
git push -u origin main
```

2. Enable GitHub Pages:
   - Go to repository **Settings** → **Pages**
   - Source: **GitHub Actions**
   - The workflow will auto-deploy on every push to `main`

3. Access your app at: `https://YOUR_USERNAME.github.io/vietqr-expense-tracker/`

## 📖 Usage

### Generate VietQR Code

1. Select a transaction category (Money In or Money Out)
2. Enter the amount or use quick amount buttons
3. Optionally add a description
4. Select a bank account
5. Click **Generate QR Code**
6. Scan the QR code with your banking app
7. Download the QR code if needed

### Track Transactions

- All generated QR codes are automatically saved as transactions
- View transaction history in the **Recent Transactions** section
- Navigate between months using the month selector
- View monthly summary with total in, out, and net amounts

### Sync to Google Sheets

1. Click the **Sync Sheets** button in the header
2. Authorize Google Sheets access (first time only)
3. Transactions will be synced to your spreadsheet

## 🎨 Customization

### Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --jade-dark: #064420;
    --jade-medium: #0a7d3e;
    --gold: #FFD700;
    /* ... */
}
```

### Categories

Add or modify categories in `config/categories.json` and update the HTML in `index.html`.

### Bank Accounts

Update bank accounts in `js/vietqr.js` and the select dropdown in `index.html`.

## 🏦 Supported Banks

VietQR supports all major Vietnamese banks. Common bank codes:

- VCB (Vietcombank): `970436`
- Techcombank: `970407`
- MBBank: `970422`
- VietinBank: `970415`
- BIDV: `970418`
- ACB: `970416`
- [Full list](https://api.vietqr.io/v2/banks)

## 📱 Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **Vanilla JavaScript** - No frameworks, pure performance
- **VietQR.io API** - QR code generation
- **Google Sheets API v4** - Data syncing
- **LocalStorage** - Client-side persistence
- **GitHub Pages** - Free hosting
- **GitHub Actions** - Auto deployment

## 🔒 Privacy & Security

- All transactions are stored locally in your browser
- No data is sent to third-party servers (except Google Sheets if you enable it)
- Google Sheets uses OAuth 2.0 for secure authentication
- Bank account details are only used for QR generation and not stored

## 📄 License

MIT License - Feel free to use and modify for your needs

## 🙏 Credits

- VietQR API: [api.vietqr.io](https://api.vietqr.io)
- Fonts: [Google Fonts](https://fonts.google.com)
- Design: Custom Vietnamese Financial Modernism aesthetic

## 🐛 Issues & Support

Found a bug or have a feature request? [Open an issue](https://github.com/YOUR_USERNAME/vietqr-expense-tracker/issues)

---

Made with 💚 and ✨ by [Your Name]
