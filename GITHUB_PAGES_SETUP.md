# GitHub Pages Setup Guide

This document outlines the steps to configure and deploy your VietQR Expense Tracker to GitHub Pages.

## Prerequisites

- A GitHub account
- Git installed on your local machine
- Your project repository initialized with Git

## Setup Steps

### Step 1: Create a GitHub Repository

If you haven't created a GitHub repository yet:

1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Enter repository details:
   - **Repository name**: `vietqr-expense-tracker` (or your preferred name)
   - **Description**: VietQR Expense Tracker with Vietnamese Financial Modernism design
   - **Visibility**: Choose Public (required for free GitHub Pages) or Private (requires GitHub Pro)
5. Click "Create repository"

### Step 2: Link Your Local Repository to GitHub

Run these commands in your project directory:

```bash
# Add the remote repository (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/vietqr-expense-tracker.git

# Verify the remote was added
git remote -v

# Push your code to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top navigation bar)
3. Scroll down to the **Pages** section in the left sidebar
4. Under **Source**, select:
   - **Source**: GitHub Actions
5. The page will refresh and show a message that GitHub Pages is being built

### Step 4: Verify Deployment

1. After pushing to the `main` branch, GitHub Actions will automatically deploy your site
2. Go to the **Actions** tab in your repository to see the deployment progress
3. Once the workflow completes (green checkmark), your site will be live
4. The URL will be: `https://USERNAME.github.io/vietqr-expense-tracker/`

You can find the exact URL in:
- Repository **Settings** → **Pages** section
- The **Actions** tab → Click on the latest workflow → View deployment URL

## Files Included for GitHub Pages

### 1. `.github/workflows/deploy.yml`

This GitHub Actions workflow automatically deploys your site whenever you push to the `main` branch.

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### 2. `.nojekyll`

An empty file that tells GitHub Pages not to process the site with Jekyll. This is important because:
- Prevents Jekyll from ignoring files/folders starting with underscore
- Ensures all your CSS, JS, and other assets are served correctly
- Speeds up the deployment process

## Deployment Process

### Automatic Deployment

Every time you push to the `main` branch:

1. GitHub Actions workflow is triggered
2. The workflow checks out your code
3. Configures GitHub Pages settings
4. Uploads all files as an artifact
5. Deploys the artifact to GitHub Pages
6. Your site is updated (usually takes 1-2 minutes)

### Manual Deployment

You can also trigger deployment manually:

1. Go to **Actions** tab
2. Select "Deploy to GitHub Pages" workflow
3. Click "Run workflow"
4. Select the `main` branch
5. Click "Run workflow"

## Updating Your Site

To update your deployed site:

```bash
# Make your changes to the code
# Stage your changes
git add .

# Commit your changes
git commit -m "Description of your changes"

# Push to GitHub
git push origin main
```

The site will automatically redeploy within 1-2 minutes.

## Troubleshooting

### Site Not Showing Up

1. **Check GitHub Actions**: Go to the Actions tab and ensure the workflow completed successfully
2. **Verify Settings**: In Settings → Pages, ensure GitHub Actions is selected as the source
3. **Wait a few minutes**: First deployments can take up to 10 minutes

### 404 Errors for Assets

1. **Check file paths**: Ensure all links in `index.html` are relative (e.g., `css/styles.css` not `/css/styles.css`)
2. **Verify .nojekyll exists**: This file should be in your repository root
3. **Check repository visibility**: If private, ensure GitHub Pages is enabled for private repos

### Workflow Failures

1. **Check permissions**: Ensure the workflow has the necessary permissions in Settings → Actions → General
2. **Review error logs**: Click on the failed workflow in the Actions tab to see detailed error messages
3. **Verify branch name**: Ensure you're pushing to the `main` branch (not `master`)

## Custom Domain (Optional)

To use a custom domain:

1. Purchase a domain from a domain registrar
2. In your repository Settings → Pages:
   - Enter your custom domain
   - Wait for DNS check to complete
3. Configure your DNS settings:
   - Add a CNAME record pointing to `USERNAME.github.io`
   - Or add A records pointing to GitHub's IP addresses
4. Enable "Enforce HTTPS" after DNS propagation

## Configuration Management

### Google Sheets Integration

The application uses Google Sheets for data storage. To configure:

1. Copy `config/sheets.config.example.js` to `config/sheets.config.js`
2. Add your Google Sheets API credentials
3. **Important**: Add `config/sheets.config.js` to `.gitignore` to protect your credentials
4. Never commit sensitive credentials to GitHub

### Environment-Specific Configuration

For production deployment, consider:
- Using GitHub Secrets for sensitive data
- Setting up environment variables in GitHub Actions
- Using a build process to inject configuration

## Monitoring and Analytics

To add analytics to your GitHub Pages site:

1. Sign up for Google Analytics or similar service
2. Add the tracking code to your `index.html`
3. Push the changes to deploy

## Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/pages)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [VietQR API Documentation](https://www.vietqr.io/docs)

## Support

If you encounter issues:
1. Check the GitHub Actions logs for error messages
2. Verify all files are committed and pushed
3. Review the troubleshooting section above
4. Check GitHub's status page for any ongoing issues

---

**Note**: This setup uses GitHub Actions for deployment, which provides automatic deployments and better control over the build process compared to the legacy GitHub Pages deployment methods.
