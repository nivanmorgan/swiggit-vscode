# Build & Publish Guide

## Prerequisites

1. **Install Node.js** (v18 or higher)
2. **Install dependencies**:
   ```bash
   cd swiggit-vscode
   npm install
   ```

3. **Install vsce** (VS Code Extension Manager):
   ```bash
   npm install -g @vscode/vsce
   ```

## Development

### Compile TypeScript
```bash
npm run compile
```

### Watch mode (auto-compile on save)
```bash
npm run watch
```

### Test locally
1. Open this folder in VS Code
2. Press F5 to open Extension Development Host
3. Test all commands in the new VS Code window

## Build VSIX Package

```bash
npm run package
```

This creates a `swiggit-1.0.0.vsix` file that can be:
- Installed locally via "Install from VSIX"
- Shared with others
- Published to VS Code Marketplace

## Publish to VS Code Marketplace

### 1. Create Publisher Account
- Go to https://marketplace.visualstudio.com/manage
- Sign in with Microsoft account
- Create publisher: `purfect-labs`

### 2. Create Personal Access Token
- Go to https://dev.azure.com/
- User Settings → Personal Access Tokens
- New Token with:
  - Name: "VS Code Extension Publishing"
  - Organization: All accessible organizations
  - Scopes: Marketplace → Manage

### 3. Login to vsce
```bash
vsce login purfect-labs
# Enter the PAT when prompted
```

### 4. Publish Extension
```bash
vsce publish
```

Or publish with version bump:
```bash
vsce publish patch  # 1.0.0 → 1.0.1
vsce publish minor  # 1.0.0 → 1.1.0
vsce publish major  # 1.0.0 → 2.0.0
```

## Pricing Strategy

### Option 1: Free with Donations
- Publish for free
- Add "Buy me a coffee" / Ko-fi link in README
- Build user base, monetize later

### Option 2: Paid from Day 1
VS Code Marketplace doesn't support paid extensions directly. Instead:

1. **Freemium Model**:
   - Free version: Basic commands (init, status, commit, push)
   - Pro version ($9.99): Advanced features like:
     - Multi-org switcher
     - GitHub API integration
     - Advanced workflows
   - License validation via API

2. **Gumroad + License Keys**:
   - Sell on Gumroad: $9.99 one-time
   - Buyers get license key
   - Extension validates key on startup
   - Implementation:
     ```typescript
     // Check license key from config
     const licenseKey = config.get('licenseKey');
     const isValid = await validateLicense(licenseKey);
     if (!isValid) {
       vscode.window.showWarningMessage(
         'Swiggit Pro requires a license. Get one at gumroad.com/swiggit'
       );
     }
     ```

3. **GitHub Sponsors**:
   - Free extension
   - Sponsors get early access to features
   - Add sponsor badge in extension

### Recommended for Launch: FREE + DONATIONS
- Build user base quickly
- Get feedback and reviews
- Add Pro version later once proven

## Marketing Checklist

- [ ] Create icon.png (128x128px)
- [ ] Add screenshots to README
- [ ] Record demo GIF
- [ ] Create YouTube demo video
- [ ] Post on:
  - [ ] Reddit r/vscode
  - [ ] Reddit r/git
  - [ ] Twitter/X
  - [ ] Dev.to
  - [ ] Hacker News
  - [ ] Product Hunt
- [ ] Add to:
  - [ ] awesome-vscode list
  - [ ] awesome-git-tools list

## Metrics to Track

- Downloads per week
- Active users (if telemetry added)
- GitHub stars
- Issues/feedback
- Conversion rate (if paid)

## Update Checklist

When releasing updates:
1. Update CHANGELOG.md
2. Bump version in package.json
3. Commit changes
4. Run `vsce publish`
5. Create GitHub release with notes
6. Announce on social media

## Troubleshooting

### "command not found" errors
Extension requires Swiggit CLI to be installed. Add to README:
```
Prerequisites: Install Swiggit CLI
curl -fsSL https://raw.githubusercontent.com/uptime-org/swiggit/main/install.sh | bash
```

### Extension not loading
Check VS Code version requirement in package.json engines

### Publishing fails
- Verify publisher name matches Azure DevOps
- Check PAT hasn't expired
- Ensure all required fields in package.json are filled

## Revenue Projections

### Conservative (Free + Donations)
- Month 1: 100 installs, 2 donations @ $5 = $10
- Month 3: 500 installs, 10 donations = $50
- Month 6: 2000 installs, 40 donations = $200

### Moderate (Freemium)
- Month 1: 100 installs, 2% convert @ $9.99 = $20
- Month 3: 500 installs, 3% convert = $150
- Month 6: 2000 installs, 5% convert = $1,000

### Aggressive (Paid + Marketing)
- Month 1: 50 sales @ $9.99 = $500
- Month 3: 200 sales = $2,000
- Month 6: 500 sales = $5,000

Target: **$500-1000/month by Month 3**
