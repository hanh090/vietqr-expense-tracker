# ⚡ Quick Start - 5 Minutes to Deploy

## 1️⃣ Create GitHub Repo (1 min)

```bash
# In your terminal
cd ~/projects/vietqr-expense-tracker

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/vietqr-expense-tracker.git
git push -u origin main
```

## 2️⃣ Enable GitHub Pages (30 sec)

1. Go to repo **Settings** → **Pages**
2. Source: **GitHub Actions**
3. Done! App will be live in 2 minutes at:
   `https://YOUR_USERNAME.github.io/vietqr-expense-tracker/`

## 3️⃣ Update Bank Details (2 min)

Edit `js/vietqr.js` line 7:

```javascript
this.bankAccounts = {
    'vcb-123456789': {
        bank: '970436',  // Your bank code
        accountNo: 'YOUR_ACCOUNT_NUMBER',
        accountName: 'YOUR_NAME'
    }
};
```

Edit `index.html` line 112 to update dropdown:

```html
<option value="vcb-123456789">VCB - *****6789</option>
```

## 4️⃣ Push Changes (30 sec)

```bash
git add .
git commit -m "Update bank configuration"
git push
```

## 5️⃣ Done! Start Using (30 sec)

Visit your app URL and:
1. Select category
2. Enter amount
3. Choose bank
4. Generate QR
5. Scan & pay!

---

## 🎯 Next Steps (Optional)

### Setup Google Sheets Sync

1. **Google Cloud Console** → Create project
2. Enable **Google Sheets API**
3. Create **OAuth Client ID** + **API Key**
4. Update `js/sheets.js`:
   ```javascript
   this.clientId = 'YOUR_CLIENT_ID';
   this.apiKey = 'YOUR_API_KEY';
   ```
5. Change `GoogleSheetsServiceMock` to `GoogleSheetsService`

Full details: See [SETUP_GUIDE.md](SETUP_GUIDE.md)

---

## 🔑 Important Files to Edit

| File | What to Change | Why |
|------|----------------|-----|
| `js/vietqr.js` | Bank account details | Your real account info |
| `index.html` | Bank dropdown options | Match your accounts |
| `js/sheets.js` | Google API credentials | Enable Sheets sync |
| `css/styles.css` | Colors/fonts | Customize design |

---

## 🎨 Quick Customization

### Change Colors

Edit `css/styles.css`:

```css
:root {
    --jade-dark: #064420;   /* Main dark color */
    --gold: #FFD700;        /* Accent color */
}
```

### Add Category

1. Edit `js/storage.js` - Add to `categories`
2. Edit `index.html` - Add button in form
3. Edit `config/categories.json` - Add config

---

## 📋 Bank Codes Reference

Common Vietnamese banks:

- **VCB** (Vietcombank): `970436`
- **Techcombank**: `970407`
- **MBBank**: `970422`
- **VietinBank**: `970415`
- **BIDV**: `970418`
- **ACB**: `970416`
- **Sacombank**: `970403`
- **VPBank**: `970432`

[Full list](https://api.vietqr.io/v2/banks)

---

## 🐛 Common Issues

**QR not generating?**
- Check bank account number is correct
- Verify amount is > 0
- Check browser console for errors

**Can't see updates?**
- Wait 2 minutes after push
- Hard refresh: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)
- Check GitHub Actions tab

**Sheets sync fails?**
- Need to setup Google API first (see full guide)
- Check API credentials are correct
- Verify Sheet ID is correct

---

## 📁 Project Structure

```
vietqr-expense-tracker/
├── index.html              # Main app page
├── css/
│   └── styles.css         # All styling
├── js/
│   ├── app.js            # Main app logic
│   ├── vietqr.js         # QR generation
│   ├── storage.js        # Data storage
│   └── sheets.js         # Google Sheets sync
├── config/
│   └── categories.json   # Category config
└── .github/
    └── workflows/
        └── deploy.yml    # Auto-deploy config
```

---

## 🎉 That's It!

You now have a fully functional VietQR expense tracker!

**Need more details?** → Read [SETUP_GUIDE.md](SETUP_GUIDE.md)

**Want to customize?** → Read [README.md](README.md)

Happy tracking! 🌿✨
