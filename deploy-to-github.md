# How to Deploy to GitHub Pages

## Step 1: Create a GitHub Repository
1. Go to GitHub.com and create a new repository
2. Name it something like "maths-question-generator"
3. Make it public (so others can access it)
4. Don't initialize with README (we already have one)

## Step 2: Initialize Git and Push to GitHub
```bash
# Initialize git
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Maths Question Generator"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Install GitHub Pages Package
```bash
npm install --save-dev gh-pages
```

## Step 4: Update package.json
Add these lines to your package.json:

```json
"homepage": "https://YOUR-USERNAME.github.io/YOUR-REPO-NAME",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

## Step 5: Deploy to GitHub Pages
```bash
npm run deploy
```

## Step 6: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings"
3. Scroll down to "GitHub Pages" section
4. Select source: "gh-pages branch"
5. Your site will be available at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME`

## Sharing Your Project
Once deployed, you can share your project by:
1. Sharing the GitHub Pages URL: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME`
2. Sharing the GitHub repository URL: `https://github.com/YOUR-USERNAME/YOUR-REPO-NAME`
3. Others can fork your repository and deploy their own version

## Notes:
- The app is completely client-side, so it will work perfectly on GitHub Pages
- No backend or API is needed
- All math generation happens in the browser
- The build process optimizes the code for production
