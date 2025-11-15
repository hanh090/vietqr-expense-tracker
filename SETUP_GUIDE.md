# 🚀 VietQR Flow - Complete Setup Guide

This guide will walk you through setting up your VietQR Expense Tracker from scratch.

## 📋 Prerequisites

- A GitHub account
- Your Vietnamese bank account details
- (Optional) A Google account for Sheets integration

## 🔧 Step-by-Step Setup

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click **New Repository**
3. Repository name: `vietqr-expense-tracker` (or your preferred name)
4. Keep it **Public** (required for free GitHub Pages)
5. **Do NOT** initialize with README (we already have one)
6. Click **Create repository**

### Step 2: Push Your Code

Open terminal in the project folder and run:

```bash
cd ~/projects/vietqr-expense-tracker

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/vietqr-expense-tracker.git

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under **Source**, select **GitHub Actions**
5. The deployment will start automatically
6. Wait 1-2 minutes for deployment to complete
7. Your site will be available at: `https://YOUR_USERNAME.github.io/vietqr-expense-tracker/`

### Step 4: Configure Bank Accounts

1. Open `js/vietqr.js` in a text editor
2. Find the `bankAccounts` object (around line 7)
3. Update with your real bank details:

```javascript
this.bankAccounts = {
    'vcb-123456789': {
        bank: '970436',              // Keep the bank code
        accountNo: 'YOUR_REAL_ACCOUNT_NUMBER',
        accountName: 'YOUR_NAME_IN_UPPERCASE'
    },
    // You can add more accounts or remove unused ones
};
```

**Important Bank Codes:**
- Vietcombank (VCB): `970436`
- Techcombank: `970407`
- MBBank: `970422`
- VietinBank: `970415`
- BIDV: `970418`
- ACB: `970416`
- Sacombank: `970403`
- VPBank: `970432`

[Full list of bank codes](https://api.vietqr.io/v2/banks)

4. Update the account dropdown in `index.html` (around line 112):

```html
<select id="bankAccount" name="bankAccount" class="form-select" required>
    <option value="">Select Bank Account</option>
    <option value="vcb-123456789">VCB - *****6789</option>
    <!-- Update these to match your accounts -->
</select>
```

5. Commit and push changes:

```bash
git add .
git commit -m "Update bank account configuration"
git push
```

### Step 5: Setup Google Sheets Integration (Optional but Recommended)

#### 5.1 Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project:
   - Click project dropdown → **New Project**
   - Name: "VietQR Expense Tracker"
   - Click **Create**

#### 5.2 Enable Google Sheets API

1. In Google Cloud Console, go to **APIs & Services** → **Library**
2. Search for "Google Sheets API"
3. Click on it and click **Enable**

#### 5.3 Create OAuth Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. If prompted, configure OAuth consent screen:
   - User Type: **External**
   - App name: "VietQR Expense Tracker"
   - User support email: Your email
   - Developer contact: Your email
   - Scopes: Add `https://www.googleapis.com/auth/spreadsheets`
   - Test users: Add your Google account email
   - Click **Save and Continue**

4. Create OAuth Client ID:
   - Application type: **Web application**
   - Name: "VietQR Web Client"
   - Authorized JavaScript origins:
     - `https://YOUR_USERNAME.github.io`
   - Click **Create**

5. Copy the **Client ID** shown

#### 5.4 Create API Key

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **API Key**
3. Copy the API key
4. Click **Restrict Key** and:
   - Application restrictions: **HTTP referrers**
   - Add: `https://YOUR_USERNAME.github.io/*`
   - API restrictions: **Restrict key**
   - Select: **Google Sheets API**
   - Click **Save**

#### 5.5 Prepare Your Google Sheet

1. Open your Google Sheet: [Your Sheet](https://docs.google.com/spreadsheets/d/1Qjrw2LqXO0s2vH8R8_9I7_5Iap2XkT2qzA7BtsIS9yw/edit)
2. Create a new sheet tab named **"Transactions"** (or use existing)
3. Add headers in row 1:
   - A1: `Date`
   - B1: `Category`
   - C1: `Type`
   - D1: `Amount`
   - E1: `Description`
   - F1: `Month`

4. Copy the Spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/1Qjrw2LqXO0s2vH8R8_9I7_5Iap2XkT2qzA7BtsIS9yw/edit
                                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                          This is your Spreadsheet ID
   ```

#### 5.6 Update Code with Credentials

1. Open `js/sheets.js`
2. Find line 7 and update:

```javascript
this.clientId = 'YOUR_CLIENT_ID_HERE';
this.apiKey = 'YOUR_API_KEY_HERE';
this.spreadsheetId = '1Qjrw2LqXO0s2vH8R8_9I7_5Iap2XkT2qzA7BtsIS9yw'; // Your sheet ID
this.sheetName = 'Transactions'; // Your sheet tab name
```

3. Find line 206 and change from Mock to Real service:

```javascript
// Change this line:
window.GoogleSheetsService = GoogleSheetsServiceMock;

// To this:
window.GoogleSheetsService = GoogleSheetsService;
```

4. Commit and push:

```bash
git add .
git commit -m "Configure Google Sheets integration"
git push
```

### Step 6: Test Your Application

1. Visit your GitHub Pages URL
2. Try generating a QR code:
   - Select a category
   - Enter an amount
   - Select bank account
   - Click Generate
3. Check if transaction appears in history
4. Click "Sync Sheets" to test Google Sheets sync
5. Verify data appears in your Google Sheet

## 🎨 Customization Tips

### Change Colors

Edit `css/styles.css` (lines 8-25):

```css
:root {
    --jade-dark: #064420;      /* Change to your preferred dark green */
    --gold: #FFD700;           /* Change to your preferred accent color */
    --bg-dark: #0d1117;        /* Background color */
    /* ... */
}
```

### Add More Categories

1. Update `js/storage.js` (lines 8-15)
2. Update HTML form in `index.html` (lines 60-90)
3. Update `config/categories.json`

### Change Fonts

Edit `index.html` (line 9) to use different Google Fonts, then update CSS:

```css
--font-display: 'Your Display Font', serif;
--font-body: 'Your Body Font', sans-serif;
```

## 🔒 Security Notes

### What's Safe to Commit:

- ✅ HTML, CSS, JS files
- ✅ Config files
- ✅ README and docs

### What's Sensitive (Keep Private):

- ❌ Google API Keys (restrict by domain)
- ❌ Bank account numbers (obfuscate in UI)

### Security Best Practices:

1. **Always restrict your Google API Key** to your GitHub Pages domain
2. **Use test bank accounts** initially to verify functionality
3. **Don't commit real account numbers** to public repos
4. **Consider using environment variables** for production

## 🐛 Troubleshooting

### QR Code Not Generating

- Check browser console for errors
- Verify bank account details are correct
- Check VietQR.io API status
- Try with a different amount

### Google Sheets Sync Failing

- Verify API credentials are correct
- Check OAuth consent screen is published
- Ensure your email is added as test user
- Check browser console for auth errors

### GitHub Pages Not Updating

- Check Actions tab for deployment status
- Wait 2-3 minutes after push
- Hard refresh browser (Cmd+Shift+R)
- Clear browser cache

### Custom Cursor Not Working

- Custom cursor only works on desktop
- Won't work on mobile devices
- Check if CSS is loading properly

## 📱 Mobile Optimization

The app is fully responsive, but some features behave differently on mobile:

- Custom cursor is hidden on mobile
- Touch interactions replace hover states
- QR codes can be long-pressed to save

## 🔄 Updating the App

To update after making changes:

```bash
cd ~/projects/vietqr-expense-tracker
git add .
git commit -m "Description of changes"
git push
```

GitHub Actions will automatically deploy your changes in ~2 minutes.

## 📊 Data Management

### Export Data

Currently, data is stored in browser LocalStorage. To backup:

1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Find key: `vietqr_transactions`
4. Copy the JSON value

### Import Data

Paste the JSON back into LocalStorage to restore.

### Sync with Google Sheets

Use the "Sync Sheets" button to backup to Google Sheets regularly.

## 🎉 You're All Set!

Your VietQR Expense Tracker is now live and ready to use!

**Your app URL:** `https://YOUR_USERNAME.github.io/vietqr-expense-tracker/`

## 💡 Tips for Daily Use

1. **Generate QR before payment** - Create the QR code before you need to pay
2. **Add descriptions** - Help track what each payment was for
3. **Sync regularly** - Click sync button weekly to backup to Sheets
4. **Check monthly summary** - Review spending patterns at month end
5. **Download important QRs** - Save QR codes for recurring payments

## 📞 Need Help?

If you run into issues:

1. Check this guide thoroughly
2. Review the README.md
3. Check browser console for errors
4. Open an issue on GitHub

---

Happy tracking! 🌿✨
