# 🚀 Swiggit VSCode Extension - Complete Launch Guide

> **Step-by-step instructions to take Swiggit from development to live production with full monetization**

## 📋 Table of Contents
- [Overview](#overview)
- [Phase 1: Immediate Launch (Day 1)](#phase-1-immediate-launch-day-1)
- [Phase 2: GitHub & CI/CD Setup (Day 1-2)](#phase-2-github--cicd-setup-day-1-2)
- [Phase 3: Monetization Infrastructure (Week 1)](#phase-3-monetization-infrastructure-week-1)
- [Phase 4: Marketing & Growth (Ongoing)](#phase-4-marketing--growth-ongoing)
- [Troubleshooting](#troubleshooting)

---

## Overview

### What You Have
- ✅ Fully functional VSCode extension
- ✅ Complete TypeScript codebase
- ✅ All Git commands implemented
- ✅ README and documentation
- ✅ Build scripts configured
- ✅ Package.json ready for publishing

### What's Missing
- ⏳ Extension icon (5 min)
- ⏳ VSCode Marketplace account (10 min)
- ⏳ GitHub repository setup (15 min)
- ⏳ CI/CD pipelines (30 min)
- ⏳ Landing page (2-3 hours)
- ⏳ Stripe + Supabase (1 hour)
- ⏳ License validation system (1 hour)

### Time to Launch
- **Minimum viable:** 30 minutes (free extension only)
- **With monetization:** 5-7 hours total
- **Full production setup:** 1-2 days

---

## Phase 1: Immediate Launch (Day 1)

### Step 1: Create Extension Icon (5 minutes)

You need a 128x128px PNG file at: `swiggit-vscode/icon.png`

**Options:**
1. **AI Generation:** Use DALL-E, Midjourney, or similar
   - Prompt: "minimalist four-leaf clover icon, flat design, green and white, tech style, 512x512px"
2. **Design Tools:** Figma, Canva, or Photoshop
3. **Quick Solution:** Use an existing clover emoji/icon and resize

**Requirements:**
- 128x128px minimum (512x512px recommended)
- PNG format
- Transparent or white background
- Professional appearance
- Matches brand (clover theme 🍀)

**Command to verify:**
```bash
cd /Users/morgan/purfect-labs/swiggit-vscode
ls -lh icon.png  # Should show ~10-50KB
```

---

### Step 2: VSCode Marketplace Publisher Account (10 minutes)

#### 2.1: Create Microsoft Account (if needed)
- Use existing account or create new at account.microsoft.com
- Recommend using purfect-labs@ email

#### 2.2: Create Publisher
1. Go to: https://marketplace.visualstudio.com/manage
2. Click "Sign in" → Use Microsoft account
3. Click "Create publisher"
4. Fill in details:
   - **Publisher ID:** `purfect-labs` (must match package.json)
   - **Display name:** `Purfect Labs`
   - **Description:** "Multi-organization Git management tools"
   - **Email:** your support email
5. Click "Create"

#### 2.3: Generate Personal Access Token (PAT)
1. Go to: https://dev.azure.com/
2. Sign in with same Microsoft account
3. Click user icon (top right) → "Personal access tokens"
4. Click "New Token"
5. Configure:
   - **Name:** "VS Code Extension Publishing"
   - **Organization:** All accessible organizations
   - **Expiration:** 1 year (or custom)
   - **Scopes:** Click "Show all scopes" → Check "Marketplace" → Check "Manage"
6. Click "Create"
7. **IMPORTANT:** Copy the token immediately (it won't be shown again)
8. Save token securely (password manager, .env file locally - DO NOT commit)

---

### Step 3: Test Extension Locally (10 minutes)

Before publishing, thoroughly test the extension:

#### 3.1: Open in VS Code
```bash
cd /Users/morgan/purfect-labs/swiggit-vscode
code .
```

#### 3.2: Launch Extension Development Host
- Press `F5` (or Run → Start Debugging)
- A new VS Code window opens with "[Extension Development Host]" in title
- This window has your extension loaded

#### 3.3: Test Each Feature
In the Extension Development Host window:

**Test 1: Initialize Config**
- Open any folder
- Press `Cmd+Shift+P`
- Type "Swiggit: Initialize Config"
- Should create `.swiggit.json` file

**Test 2: Status Bar**
- Look at bottom status bar
- Should see identity icon/info
- Click it to verify it shows details

**Test 3: Show Identity**
- `Cmd+Shift+P` → "Swiggit: Show Identity"
- Should display identity information

**Test 4: Quick Commit**
- Make a change to any file
- `Cmd+Shift+P` → "Swiggit: Quick Commit & Push"
- Test the workflow

**Test 5: Commands in SCM**
- Open Source Control panel (Cmd+Shift+G)
- Verify Swiggit buttons appear in SCM toolbar

#### 3.4: Check for Errors
- Look at Debug Console in main VS Code window
- Check for any error messages
- Fix any issues before publishing

---

### Step 4: Package Extension (5 minutes)

#### 4.1: Ensure Dependencies Installed
```bash
cd /Users/morgan/purfect-labs/swiggit-vscode
npm install
npm install -g @vscode/vsce  # If not already installed
```

#### 4.2: Compile TypeScript
```bash
npm run compile
```

Should see output:
```
tsc -p ./
✓ Compilation complete
```

#### 4.3: Package VSIX
```bash
npm run package
# Or directly: vsce package
```

Expected output:
```
Executing prepublish script 'npm run compile'...
...
DONE  Packaged: /Users/morgan/purfect-labs/swiggit-vscode/swiggit-1.0.0.vsix (XXX files, XXX KB)
```

#### 4.4: Verify VSIX File
```bash
ls -lh *.vsix
# Should show: swiggit-1.0.0.vsix (~1-5MB)
```

---

### Step 5: Publish to Marketplace (5 minutes)

#### 5.1: Login to vsce
```bash
vsce login purfect-labs
```

Enter the Personal Access Token when prompted.

Expected output:
```
Personal Access Token for publisher 'purfect-labs': ****
✓ Successfully logged in as purfect-labs
```

#### 5.2: Publish Extension
```bash
vsce publish
```

Output should show:
```
Publishing purfect-labs.swiggit@1.0.0...
✓ Successfully published purfect-labs.swiggit@1.0.0!
Your extension will live at https://marketplace.visualstudio.com/items?itemName=purfect-labs.swiggit
```

#### 5.3: Verify Publication
1. Visit: https://marketplace.visualstudio.com/items?itemName=purfect-labs.swiggit
2. Extension should be visible within 5-10 minutes
3. Check:
   - Icon appears correctly
   - README renders properly
   - All metadata is correct
   - Screenshots/GIFs display (if added)

#### 5.4: Test Installation from Marketplace
1. Open VS Code (fresh instance)
2. Go to Extensions (Cmd+Shift+X)
3. Search "Swiggit"
4. Click Install
5. Test basic functionality

**🎉 CONGRATULATIONS! Your extension is now LIVE! 🎉**

---

## Phase 2: GitHub & CI/CD Setup (Day 1-2)

### Step 6: Push to GitHub (15 minutes)

#### 6.1: Ensure .gitignore is Correct
```bash
cat .gitignore
```

Should include:
```
out
node_modules
.vscode-test/
*.vsix
.DS_Store
.env
.env.local
```

#### 6.2: Initialize Git (if not already)
```bash
cd /Users/morgan/purfect-labs/swiggit-vscode
git init
git add .
git commit -m "Initial commit: Swiggit v1.0.0"
```

#### 6.3: Create GitHub Repository
Two options:

**Option A: GitHub CLI**
```bash
gh repo create purfect-labs/swiggit-vscode --public --source=. --remote=origin --push
```

**Option B: GitHub Web Interface**
1. Go to: https://github.com/new
2. Owner: purfect-labs (or your account)
3. Repository name: `swiggit-vscode`
4. Description: "Multi-Organization Git Manager for VS Code"
5. Public
6. Don't initialize with README (you already have one)
7. Click "Create repository"
8. Follow the instructions to push existing repo:
```bash
git remote add origin https://github.com/purfect-labs/swiggit-vscode.git
git branch -M main
git push -u origin main
```

#### 6.4: Configure Repository Settings
On GitHub:
1. Go to Settings → General
2. **Topics:** Add tags: `vscode`, `git`, `identity-management`, `multi-org`, `ssh`, `github`
3. **Social Preview:** Upload icon as social preview image
4. Settings → Options → Features:
   - ✅ Issues
   - ✅ Discussions (optional)
   - ✅ Projects (optional)

---

### Step 7: GitHub Actions CI/CD (30 minutes)

Create automated workflows for testing and publishing.

#### 7.1: Create CI Workflow

**File:** `.github/workflows/ci.yml`

```yaml
name: CI

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18, 20]
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Lint
        run: npm run lint
      
      - name: Compile TypeScript
        run: npm run compile
      
      - name: Package extension
        run: npm run package
      
      - name: Upload VSIX artifact
        uses: actions/upload-artifact@v4
        if: matrix.node-version == 20
        with:
          name: swiggit-vsix
          path: '*.vsix'
```

#### 7.2: Create Release & Publish Workflow

**File:** `.github/workflows/release.yml`

```yaml
name: Release & Publish

on:
  push:
    tags:
      - 'v*.*.*'

jobs:
  release:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Compile & Package
        run: |
          npm run compile
          npm run package
      
      - name: Publish to VSCode Marketplace
        run: npx vsce publish -p ${{ secrets.VSCE_PAT }}
        env:
          VSCE_PAT: ${{ secrets.VSCE_PAT }}
      
      - name: Create GitHub Release
        uses: softprops/action-gh-release@v1
        with:
          files: '*.vsix'
          body: |
            See [CHANGELOG.md](https://github.com/purfect-labs/swiggit-vscode/blob/main/CHANGELOG.md) for details.
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

#### 7.3: Add Secret to GitHub
1. Go to repository Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Name: `VSCE_PAT`
4. Value: Your Personal Access Token (from Step 2.3)
5. Click "Add secret"

#### 7.4: Commit and Push Workflows
```bash
git add .github/workflows/
git commit -m "Add CI/CD workflows"
git push
```

#### 7.5: Verify Workflows
1. Go to Actions tab on GitHub
2. Should see "CI" workflow running
3. Wait for it to complete (green checkmark)

#### 7.6: Test Release Workflow
To publish a new version via GitHub Actions:
```bash
# Update version in package.json first
npm version patch  # or minor, or major
git push
git push --tags
# This triggers the release workflow
```

---

## Phase 3: Monetization Infrastructure (Week 1)

### Step 8: Landing Page Setup (2-3 hours)

#### 8.1: Create Landing Page Repository
```bash
cd /Users/morgan/purfect-labs
npx create-next-app@latest swiggit-landing --typescript --tailwind --app
cd swiggit-landing
```

Or copy from aijump-landing:
```bash
cp -r /Users/morgan/Herd/aijump-landing /Users/morgan/purfect-labs/swiggit-landing
cd /Users/morgan/purfect-labs/swiggit-landing
npm install
```

#### 8.2: Customize Landing Page
Edit the following files:

**`package.json`:**
- Change name to `swiggit-landing`
- Update repository URLs

**`app/page.tsx`:**
- Replace AiJump branding with Swiggit
- Update value proposition
- Update pricing ($7.99/month)
- Update features list
- Add clover branding 🍀

**`app/layout.tsx`:**
- Update metadata (title, description)
- Update favicon

**Key sections to include:**
1. **Hero:** "Never Commit with the Wrong Identity Again"
2. **Problem:** Freelancers/contractors juggling multiple accounts
3. **Solution:** Per-project Git identity management
4. **Features:** Multi-org, SSH isolation, quick workflows
5. **Pricing:** Free tier + Pro ($7.99/month)
6. **CTA:** "Get Pro" button → Stripe checkout

#### 8.3: Environment Variables
Create `.env.local`:
```bash
cp .env.example .env.local
```

Fill in (leave as placeholders for now):
```
NEXT_PUBLIC_BASE_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_PRICE_ID=price_xxx
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=xxx
LICENSE_SECRET=your-random-secret-string-min-32-chars
```

#### 8.4: Test Locally
```bash
npm run dev
```
Visit: http://localhost:3000

---

### Step 9: Stripe Setup (30 minutes)

#### 9.1: Create Stripe Account
1. Go to: https://stripe.com
2. Sign up (or login)
3. Complete business verification
4. Note: Start with test mode

#### 9.2: Create Product
1. Go to: Stripe Dashboard → Products
2. Click "Add product"
3. Fill in:
   - **Name:** Swiggit Pro
   - **Description:** "Advanced Git identity management for VSCode"
   - **Pricing:** Recurring
   - **Price:** $7.99 USD
   - **Billing period:** Monthly
   - **Free trial:** 7 days
4. Click "Save product"
5. Copy the **Price ID** (starts with `price_`)

#### 9.3: Set Up Webhook
1. Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. **Endpoint URL:** `https://swiggit.dev/api/webhook` (update after deployment)
   - For testing: Use ngrok or similar
   - `ngrok http 3000` → Get URL → Use `https://xxx.ngrok.io/api/webhook`
4. **Events to send:**
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
5. Click "Add endpoint"
6. Copy **Signing secret** (starts with `whsec_`)

#### 9.4: Get API Keys
1. Stripe Dashboard → Developers → API keys
2. Copy:
   - **Secret key** (starts with `sk_test_` for test mode)
   - **Publishable key** (starts with `pk_test_`)

#### 9.5: Update .env.local
```bash
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
STRIPE_PRICE_ID=price_your_price_id
```

---

### Step 10: Supabase Setup (30 minutes)

#### 10.1: Create Supabase Project
1. Go to: https://supabase.com
2. Sign up / Login
3. Click "New project"
4. Fill in:
   - **Name:** swiggit-licenses
   - **Database Password:** Generate strong password (save it!)
   - **Region:** Choose closest to your users
5. Click "Create new project"
6. Wait 2-3 minutes for provisioning

#### 10.2: Create Licenses Table
1. Go to: SQL Editor (left sidebar)
2. Click "New query"
3. Paste:

```sql
-- Create licenses table
CREATE TABLE licenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  license_key TEXT NOT NULL UNIQUE,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT,
  status TEXT DEFAULT 'active',
  plan TEXT DEFAULT 'pro',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for faster lookups
CREATE INDEX idx_licenses_stripe_customer ON licenses(stripe_customer_id);
CREATE INDEX idx_licenses_email ON licenses(email);
CREATE INDEX idx_licenses_key ON licenses(license_key);

-- Enable Row Level Security (RLS)
ALTER TABLE licenses ENABLE ROW LEVEL SECURITY;

-- Policy: Service role can do anything
CREATE POLICY "Service role can manage licenses"
  ON licenses
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
```

4. Click "Run"
5. Verify: Go to Table Editor → Should see `licenses` table

#### 10.3: Get API Credentials
1. Go to: Settings → API (left sidebar)
2. Copy:
   - **Project URL** (`https://xxx.supabase.co`)
   - **anon public key** (for client-side - not needed yet)
   - **service_role key** (for server-side - KEEP SECRET!)

#### 10.4: Update .env.local
```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

#### 10.5: Generate License Secret
```bash
# Generate random 32-character secret
openssl rand -base64 32
```

Add to `.env.local`:
```bash
LICENSE_SECRET=your_generated_secret_here
```

---

### Step 11: Deploy Landing Page to Vercel (20 minutes)

#### 11.1: Push to GitHub
```bash
cd /Users/morgan/purfect-labs/swiggit-landing
git init
git add .
git commit -m "Initial commit: Swiggit landing page"
gh repo create purfect-labs/swiggit-landing --public --source=. --remote=origin --push
```

#### 11.2: Connect to Vercel
1. Go to: https://vercel.com
2. Sign up / Login (use GitHub account)
3. Click "Add New Project"
4. Import `purfect-labs/swiggit-landing`
5. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** npm run build
   - **Output Directory:** .next

#### 11.3: Add Environment Variables
In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_BASE_URL=https://swiggit-landing.vercel.app
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...
NEXT_PUBLIC_SUPABASE_URL=https://...supabase.co
SUPABASE_SERVICE_ROLE_KEY=...
LICENSE_SECRET=...
```

#### 11.4: Deploy
1. Click "Deploy"
2. Wait 2-3 minutes
3. Get deployment URL (e.g., `https://swiggit-landing.vercel.app`)

#### 11.5: Update Stripe Webhook URL
1. Go back to Stripe Dashboard → Webhooks
2. Edit webhook endpoint
3. Update URL to production: `https://swiggit-landing.vercel.app/api/webhook`
4. Save

#### 11.6: Configure Custom Domain (Optional)
1. Buy domain: `swiggit.dev` (Namecheap, Google Domains, etc.)
2. In Vercel: Settings → Domains
3. Add domain: `swiggit.dev`
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-60 minutes)
6. Update `NEXT_PUBLIC_BASE_URL` in Vercel env vars

---

### Step 12: Add License Validation to Extension (1 hour)

#### 12.1: Add License Configuration Setting

**File:** `package.json`

Add to `contributes.configuration.properties`:

```json
"swiggit.licenseKey": {
  "type": "string",
  "default": "",
  "description": "Swiggit Pro license key (get yours at swiggit.dev)"
}
```

#### 12.2: Create License Validation Module

**File:** `src/license.ts`

```typescript
import * as vscode from 'vscode';

interface LicenseStatus {
  valid: boolean;
  plan: 'free' | 'pro';
  email?: string;
  error?: string;
}

export async function validateLicense(): Promise<LicenseStatus> {
  const config = vscode.workspace.getConfiguration('swiggit');
  const licenseKey = config.get<string>('licenseKey', '');

  if (!licenseKey) {
    return { valid: false, plan: 'free' };
  }

  try {
    // Call your API to validate license
    const response = await fetch('https://swiggit.dev/api/validate-license', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ license_key: licenseKey }),
    });

    if (!response.ok) {
      return { valid: false, plan: 'free', error: 'Invalid license' };
    }

    const data = await response.json();
    
    if (data.status === 'active') {
      return {
        valid: true,
        plan: 'pro',
        email: data.email,
      };
    }

    return { valid: false, plan: 'free', error: data.message };
  } catch (error) {
    console.error('License validation error:', error);
    return { valid: false, plan: 'free', error: 'Validation failed' };
  }
}

export async function showUpgradePrompt() {
  const result = await vscode.window.showInformationMessage(
    'This feature requires Swiggit Pro. Upgrade for $7.99/month (7-day free trial).',
    'Get Pro',
    'Maybe Later'
  );

  if (result === 'Get Pro') {
    vscode.env.openExternal(vscode.Uri.parse('https://swiggit.dev'));
  }
}

export function isProFeature(feature: string): boolean {
  const proFeatures = [
    'createRepo',
    'orgSwitcher',
    'workflowAutomation',
    'customTemplates',
  ];
  return proFeatures.includes(feature);
}
```

#### 12.3: Update Extension Activation

**File:** `src/extension.ts`

Add at the top:
```typescript
import { validateLicense, showUpgradePrompt, isProFeature } from './license';

let licenseStatus: { valid: boolean; plan: 'free' | 'pro' } = {
  valid: false,
  plan: 'free',
};
```

In `activate()` function:
```typescript
export async function activate(context: vscode.ExtensionContext) {
  console.log('Swiggit extension activated');

  // Validate license on activation
  licenseStatus = await validateLicense();
  if (licenseStatus.valid) {
    vscode.window.showInformationMessage(`Swiggit Pro activated! 🍀`);
  }

  // ... rest of activation code
}
```

#### 12.4: Gate Pro Features

For any Pro feature (e.g., createRepo command):

```typescript
const createRepo = vscode.commands.registerCommand('swiggit.createRepo', async () => {
  // Check if Pro feature
  if (!licenseStatus.valid) {
    await showUpgradePrompt();
    return;
  }

  // Pro feature logic here
  // ...
});
```

#### 12.5: Create API Endpoint for License Validation

**File:** `swiggit-landing/app/api/validate-license/route.ts`

```typescript
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  try {
    const { license_key } = await request.json();

    if (!license_key) {
      return NextResponse.json(
        { error: 'License key required' },
        { status: 400 }
      );
    }

    // Query database
    const { data, error } = await supabase
      .from('licenses')
      .select('*')
      .eq('license_key', license_key)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { status: 'invalid', message: 'License not found' },
        { status: 404 }
      );
    }

    // Check status
    if (data.status !== 'active') {
      return NextResponse.json({
        status: data.status,
        message: `License is ${data.status}`,
      });
    }

    // Valid license
    return NextResponse.json({
      status: 'active',
      plan: data.plan,
      email: data.email,
    });
  } catch (error: any) {
    console.error('License validation error:', error);
    return NextResponse.json(
      { error: 'Validation failed' },
      { status: 500 }
    );
  }
}
```

#### 12.6: Redeploy
```bash
# Extension
cd /Users/morgan/purfect-labs/swiggit-vscode
npm run compile
vsce publish patch

# Landing page (auto-deploys on push)
cd /Users/morgan/purfect-labs/swiggit-landing
git add .
git commit -m "Add license validation API"
git push
```

---

## Phase 4: Marketing & Growth (Ongoing)

### Step 13: Create Marketing Assets (2-3 hours)

#### 13.1: Demo Video (30 min)
Record 2-3 minute demo showing:
1. The problem (wrong identity commits)
2. Installing Swiggit
3. Setting up .swiggit.json
4. Using quick commit workflow
5. Multi-org scenario

Tools:
- **Screen recording:** QuickTime, OBS, or Loom
- **Editing:** iMovie, Final Cut, or DaVinci Resolve
- **Upload to:** YouTube, Vimeo

#### 13.2: Screenshots (30 min)
Capture:
1. VS Code with Swiggit in action
2. Status bar showing identity
3. Command palette with Swiggit commands
4. .swiggit.json configuration file
5. Quick commit workflow

Add to:
- README.md (GitHub)
- Marketplace listing
- Landing page

#### 13.3: GIF Demos (30 min)
Create animated GIFs showing:
1. Quick commit & push
2. Identity switcher
3. Config initialization

Tools: Gifox, LICEcap, or ScreenToGif

#### 13.4: Social Media Graphics
Create posts for:
- Twitter/X (1200x675px)
- LinkedIn (1200x627px)
- Reddit (various)

Include:
- Logo/icon
- Key value proposition
- Screenshot
- Call to action

---

### Step 14: Launch Marketing Campaign (Week 1)

#### Day 1: Launch Announcement

**Reddit Posts:**
1. r/vscode
   ```
   Title: [New Extension] Swiggit - Never commit with wrong Git identity again
   
   Body: Hey r/vscode! I built Swiggit to solve a problem I had as a freelancer...
   
   Features:
   - Per-project Git identities
   - Multi-org SSH key management
   - Quick commit workflows
   - Status bar identity display
   
   Free and open source. Would love feedback!
   
   Marketplace: [link]
   GitHub: [link]
   ```

2. r/git (similar format)
3. r/programming (if Show Off Saturday)

**Twitter/X:**
```
🍀 Launching Swiggit - a VSCode extension for developers juggling multiple Git identities!

Never again commit to a client repo with your personal account.

✅ Per-project identities
✅ Multi-org support  
✅ SSH key isolation
✅ Quick workflows

Free & open source 🎉

[link] [GIF demo]
```

**Hacker News (Show HN):**
```
Title: Show HN: Swiggit – Multi-organization Git identity manager for VS Code

URL: https://github.com/purfect-labs/swiggit-vscode

Text: Hey HN! I'm a freelancer who works with multiple clients...
(Tell your story, explain the problem, show the solution)
```

**Product Hunt:**
1. Go to: https://www.producthunt.com/posts/new
2. Fill in product details
3. Upload assets
4. Schedule for launch day
5. Prepare to engage with comments

#### Day 2-3: Content Marketing

**Dev.to Article:**
```
Title: "How I Built a VSCode Extension to Manage Multiple Git Identities"

Sections:
1. The Problem
2. Existing Solutions (and why they fell short)
3. Building Swiggit
4. Technical Architecture
5. Results & Learnings
6. What's Next
```

**YouTube Video Description:**
```
Swiggit: Multi-Organization Git Manager for VS Code

Ever committed to a client repo with your personal GitHub account? 😱

Swiggit solves this by managing per-project Git identities automatically.

Perfect for:
✅ Freelancers
✅ Contractors  
✅ Multi-org developers
✅ Anyone with >1 GitHub account

Get it free: https://marketplace.visualstudio.com/items?itemName=purfect-labs.swiggit

Timestamps:
0:00 - The Problem
0:45 - Installing Swiggit
1:30 - Setting Up
2:15 - Using Swiggit
3:00 - Advanced Features

GitHub: https://github.com/purfect-labs/swiggit-vscode
```

#### Day 4-7: Community Outreach

**Developer Communities:**
- Post in relevant Discord servers (web dev, freelancing, etc.)
- Share in Slack workspaces
- LinkedIn post (professional angle)
- Dev communities on Telegram

**Direct Outreach:**
- Email freelancer communities
- Message developer influencers
- Ask for feedback from beta users
- Reach out to VSCode extension curators

**Engagement:**
- Respond to all comments/feedback within 24h
- Fix reported bugs immediately
- Thank everyone who tries it
- Ask for reviews/ratings

---

### Step 15: Track Metrics (Ongoing)

#### 15.1: Extension Metrics

**VSCode Marketplace:**
- Check daily downloads
- Monitor ratings/reviews
- Track install count growth

**GitHub:**
- Stars and forks
- Issues opened/closed
- Pull requests
- Traffic stats

#### 15.2: Revenue Metrics

**Stripe Dashboard:**
- New subscriptions
- MRR (Monthly Recurring Revenue)
- Churn rate
- Trial conversions

**Supabase:**
- Query license table for stats:
```sql
-- Total licenses
SELECT COUNT(*) FROM licenses;

-- Active licenses
SELECT COUNT(*) FROM licenses WHERE status = 'active';

-- Revenue (approximate)
SELECT COUNT(*) * 7.99 as mrr FROM licenses WHERE status = 'active';

-- Recent signups
SELECT * FROM licenses ORDER BY created_at DESC LIMIT 10;
```

#### 15.3: Set Up Analytics Dashboard

Create simple dashboard to track:
- Daily active installs
- New installations per day
- Conversion rate (free → pro)
- MRR growth
- Customer churn

Tools: Google Sheets, Grafana, or custom Next.js dashboard

---

## Troubleshooting

### Extension Won't Publish

**Error: "Publisher not found"**
- Solution: Verify publisher name matches exactly in package.json and vsce login

**Error: "Invalid PAT"**
- Solution: Generate new PAT with correct scopes (Marketplace → Manage)

**Error: "Icon not found"**
- Solution: Ensure icon.png exists in root and is 128x128px minimum

### License Validation Failing

**Error: "License not found"**
- Check Supabase table for license key
- Verify API endpoint is deployed
- Check CORS settings

**Error: "Network request failed"**
- Verify landing page is deployed
- Check HTTPS is used (not HTTP)
- Verify no ad blockers interfering

### Stripe Webhook Not Firing

**Issue: Payments complete but no license generated**
- Check webhook endpoint URL is correct
- Verify webhook signature secret matches
- Check Vercel function logs for errors
- Test webhook with Stripe CLI:
  ```bash
  stripe listen --forward-to localhost:3000/api/webhook
  ```

### Extension Not Loading

**Error: "Extension failed to activate"**
- Check VS Code Developer Tools (Help → Toggle Developer Tools)
- Look for errors in Console
- Verify extension.ts has no syntax errors
- Check package.json activation events

### Supabase Connection Issues

**Error: "Database connection failed"**
- Verify Supabase URL and service_role key
- Check database is not paused (free tier pauses after inactivity)
- Verify RLS policies allow service_role access

---

## Quick Reference Commands

### Extension Development
```bash
# Compile TypeScript
npm run compile

# Watch mode (auto-compile)
npm run watch

# Lint code
npm run lint

# Package extension
npm run package

# Publish to marketplace
vsce publish

# Publish with version bump
vsce publish patch   # 1.0.0 → 1.0.1
vsce publish minor   # 1.0.0 → 1.1.0
vsce publish major   # 1.0.0 → 2.0.0
```

### Landing Page
```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (auto via git push)
git push
```

### Testing
```bash
# Test Stripe webhook locally
stripe listen --forward-to localhost:3000/api/webhook
stripe trigger checkout.session.completed

# Test license validation
curl -X POST https://swiggit.dev/api/validate-license \
  -H "Content-Type: application/json" \
  -d '{"license_key":"test_key"}'
```

---

## Support & Resources

### Documentation
- VSCode Extension API: https://code.visualstudio.com/api
- vsce CLI: https://github.com/microsoft/vsce
- Stripe API: https://stripe.com/docs/api
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs

### Communities
- VSCode Extension Dev: https://discord.gg/vscode
- Stripe Developers: https://discord.gg/stripe
- Indie Hackers: https://www.indiehackers.com

### Your Assets
- Extension Repo: https://github.com/purfect-labs/swiggit-vscode
- Landing Page Repo: https://github.com/purfect-labs/swiggit-landing
- Marketplace: https://marketplace.visualstudio.com/items?itemName=purfect-labs.swiggit
- Landing Page: https://swiggit.dev

---

## Success Checklist

### Week 1
- [ ] Extension published to marketplace
- [ ] GitHub repo is public and polished
- [ ] CI/CD pipelines working
- [ ] Landing page deployed
- [ ] Stripe + Supabase configured
- [ ] License validation working
- [ ] Posted to Reddit, HN, Twitter
- [ ] 50-100 installs
- [ ] 5+ GitHub stars

### Month 1
- [ ] 500+ installs
- [ ] 25+ GitHub stars
- [ ] $100+ MRR
- [ ] 5+ positive reviews
- [ ] YouTube demo published
- [ ] Blog post published
- [ ] Product Hunt launch complete

### Month 3
- [ ] 2,000+ installs
- [ ] 100+ GitHub stars
- [ ] $500+ MRR
- [ ] v1.1.0 with new features
- [ ] Active community (Discord/Slack)
- [ ] 20+ Pro subscribers

---

**Good luck with your launch! 🚀🍀**

Questions? Issues? Open an issue on GitHub or email support@swiggit.dev
