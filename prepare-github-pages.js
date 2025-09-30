#!/usr/bin/env node

/**
 * GitHub Pages deployment preparation script
 * Ensures the site is ready for GitHub Pages deployment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class GitHubPagesPrep {
  constructor() {
    this.issues = [];
    this.warnings = [];
    this.fixes = [];
  }

  log(message, type = 'info') {
    const symbols = {
      info: 'ℹ️',
      success: '✅',
      error: '❌',
      warning: '⚠️',
      fix: '🔧'
    };
    console.log(`${symbols[type]} ${message}`);
  }

  addIssue(message) {
    this.issues.push(message);
    this.log(message, 'error');
  }

  addWarning(message) {
    this.warnings.push(message);
    this.log(message, 'warning');
  }

  addFix(message) {
    this.fixes.push(message);
    this.log(message, 'fix');
  }

  // Check and fix Jekyll configuration for GitHub Pages
  checkJekyllConfig() {
    this.log('Checking Jekyll configuration for GitHub Pages compatibility...');
    
    const configPath = '_config.yml';
    if (!fs.existsSync(configPath)) {
      this.addIssue('_config.yml not found');
      return;
    }

    let config = fs.readFileSync(configPath, 'utf8');
    let modified = false;

    // Check for GitHub Pages compatible theme
    if (!config.includes('remote_theme: daattali/beautiful-jekyll')) {
      this.addWarning('Beautiful Jekyll theme not configured as remote_theme');
    }

    // Ensure proper plugins for GitHub Pages
    const requiredPlugins = [
      'jekyll-paginate',
      'jekyll-sitemap', 
      'jekyll-feed',
      'jekyll-seo-tag'
    ];

    const pluginsSection = config.match(/plugins:\s*\n((?:\s*-\s*.+\n)*)/);
    if (pluginsSection) {
      const currentPlugins = pluginsSection[1];
      requiredPlugins.forEach(plugin => {
        if (!currentPlugins.includes(plugin)) {
          this.addWarning(`Missing recommended plugin: ${plugin}`);
        }
      });
    } else {
      this.addWarning('No plugins section found in _config.yml');
    }

    // Check for GitHub Pages incompatible plugins
    const incompatiblePlugins = [
      'jekyll-admin',
      'jekyll-babel',
      'jekyll-coffeescript'
    ];

    incompatiblePlugins.forEach(plugin => {
      if (config.includes(plugin)) {
        this.addIssue(`Incompatible plugin found: ${plugin} (not supported by GitHub Pages)`);
      }
    });

    // Ensure proper baseurl and url settings
    if (!config.includes('baseurl:') || config.includes('baseurl: ""')) {
      this.log('baseurl is empty (correct for GitHub Pages with custom domain)', 'success');
    }

    if (!config.includes('url:') || config.includes('url: ""')) {
      this.addWarning('url should be set to your GitHub Pages URL (e.g., https://username.github.io)');
    }

    this.log('Jekyll configuration check completed');
  }

  // Check Gemfile for GitHub Pages compatibility
  checkGemfile() {
    this.log('Checking Gemfile for GitHub Pages compatibility...');
    
    if (!fs.existsSync('Gemfile')) {
      this.addWarning('Gemfile not found - creating basic GitHub Pages Gemfile');
      this.createGemfile();
      return;
    }

    const gemfile = fs.readFileSync('Gemfile', 'utf8');
    
    if (gemfile.includes('github-pages')) {
      this.log('GitHub Pages gem found', 'success');
    } else if (gemfile.includes('jekyll')) {
      this.addWarning('Using jekyll gem instead of github-pages gem');
    } else {
      this.addIssue('No Jekyll or GitHub Pages gem found in Gemfile');
    }

    // Check for incompatible gems
    const incompatibleGems = [
      'jekyll-admin',
      'jekyll-babel'
    ];

    incompatibleGems.forEach(gem => {
      if (gemfile.includes(gem)) {
        this.addIssue(`Incompatible gem found: ${gem}`);
      }
    });
  }

  // Create a basic Gemfile for GitHub Pages
  createGemfile() {
    const gemfileContent = `source "https://rubygems.org"

# GitHub Pages gem
gem "github-pages", group: :jekyll_plugins

# Additional gems for development
group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-sitemap"
  gem "jekyll-seo-tag"
end

# Windows and JRuby does not include zoneinfo files, so bundle the tzinfo-data gem
# and associated library.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.1.1", :platforms => [:mingw, :x64_mingw, :mswin]

# Lock \`http_parser.rb\` gem to \`v0.6.x\` on JRuby builds since newer versions of the gem
# do not have a Java counterpart.
gem "http_parser.rb", "~> 0.6.0", :platforms => [:jruby]
`;

    fs.writeFileSync('Gemfile', gemfileContent);
    this.addFix('Created GitHub Pages compatible Gemfile');
  }

  // Check for GitHub Pages deployment files
  checkDeploymentFiles() {
    this.log('Checking deployment files...');
    
    // Check for .gitignore
    if (fs.existsSync('.gitignore')) {
      const gitignore = fs.readFileSync('.gitignore', 'utf8');
      
      const requiredIgnores = [
        '_site/',
        '.sass-cache/',
        '.jekyll-cache/',
        '.jekyll-metadata',
        'Gemfile.lock'
      ];

      requiredIgnores.forEach(ignore => {
        if (!gitignore.includes(ignore)) {
          this.addWarning(`Missing from .gitignore: ${ignore}`);
        }
      });
    } else {
      this.createGitignore();
    }

    // Check for README.md
    if (!fs.existsSync('README.md')) {
      this.addWarning('README.md not found - recommended for GitHub repositories');
      this.createReadme();
    }
  }

  // Create .gitignore file
  createGitignore() {
    const gitignoreContent = `# Jekyll build files
_site/
.sass-cache/
.jekyll-cache/
.jekyll-metadata

# Dependency files
Gemfile.lock
node_modules/
package-lock.json

# OS files
.DS_Store
Thumbs.db

# Editor files
.vscode/
.idea/
*.swp
*.swo

# Logs
*.log

# Environment files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Test files
deployment-test-report.json
link-validation-report.json
`;

    fs.writeFileSync('.gitignore', gitignoreContent);
    this.addFix('Created .gitignore file');
  }

  // Create README.md
  createReadme() {
    const readmeContent = `# Service Animal Placement Nonprofit Website

A Jekyll website for a nonprofit organization that places trained hypoallergenic service animals with individuals who have spinal cord injuries and neurological disorders in NYC.

## Features

- Professional, accessible design using Beautiful Jekyll theme
- Contact form for general inquiries
- Comprehensive application form for prospective clients
- Educational blog about service animals
- Mobile-responsive design
- WCAG accessibility compliance

## Technology Stack

- **Static Site Generator**: Jekyll
- **Theme**: Beautiful Jekyll
- **Hosting**: GitHub Pages
- **Forms**: Formspree integration
- **Email**: Forms send to dog@cmejo.com

## Local Development

1. Install Ruby and Bundler
2. Clone this repository
3. Run \`bundle install\`
4. Run \`bundle exec jekyll serve\`
5. Visit \`http://localhost:4000\`

## Deployment

This site is configured for GitHub Pages deployment. Simply push to the main branch and GitHub Pages will automatically build and deploy the site.

## Testing

Run the test suite before deployment:

\`\`\`bash
# Test deployment readiness
node test-deployment-readiness.js

# Validate all links
node validate-links.js

# Test forms (requires Jekyll server)
open test-forms.html
\`\`\`

## Contact

For questions about this website, contact: dog@cmejo.com

## License

This project is for a nonprofit organization. Please respect the mission and content.
`;

    fs.writeFileSync('README.md', readmeContent);
    this.addFix('Created README.md file');
  }

  // Check site structure
  checkSiteStructure() {
    this.log('Checking site structure...');
    
    const requiredFiles = [
      'index.md',
      'about.md',
      'contact.md',
      'privacy.md',
      'terms.md',
      'prospective-clients.md',
      'blog/index.md'
    ];

    requiredFiles.forEach(file => {
      if (!fs.existsSync(file)) {
        this.addIssue(`Required file missing: ${file}`);
      }
    });

    // Check for blog posts
    if (fs.existsSync('_posts')) {
      const posts = fs.readdirSync('_posts').filter(f => f.endsWith('.md'));
      if (posts.length < 3) {
        this.addWarning(`Only ${posts.length} blog posts found, recommended to have at least 3`);
      }
    } else {
      this.addIssue('_posts directory not found');
    }

    // Check for assets
    const assetDirs = ['assets/css', 'assets/js'];
    assetDirs.forEach(dir => {
      if (!fs.existsSync(dir)) {
        this.addWarning(`Asset directory missing: ${dir}`);
      }
    });
  }

  // Test build process
  testBuild() {
    this.log('Testing Jekyll build process...');
    
    try {
      // Clean previous build
      if (fs.existsSync('_site')) {
        execSync('rm -rf _site', { stdio: 'pipe' });
      }

      // Test build
      execSync('bundle exec jekyll build --safe', { 
        stdio: 'pipe',
        timeout: 60000 
      });

      if (fs.existsSync('_site/index.html')) {
        this.log('Jekyll build successful', 'success');
        
        // Check key pages were generated
        const keyPages = [
          '_site/index.html',
          '_site/about/index.html',
          '_site/contact/index.html',
          '_site/blog/index.html'
        ];

        keyPages.forEach(page => {
          if (fs.existsSync(page)) {
            this.log(`Generated: ${page}`, 'success');
          } else {
            this.addWarning(`Page not generated: ${page}`);
          }
        });

      } else {
        this.addIssue('Jekyll build completed but no index.html generated');
      }

    } catch (error) {
      this.addIssue(`Jekyll build failed: ${error.message}`);
    }
  }

  // Create GitHub Actions workflow (optional)
  createGitHubActions() {
    const workflowDir = '.github/workflows';
    const workflowFile = path.join(workflowDir, 'jekyll.yml');
    
    if (fs.existsSync(workflowFile)) {
      this.log('GitHub Actions workflow already exists', 'success');
      return;
    }

    // Create workflow directory
    if (!fs.existsSync(workflowDir)) {
      fs.mkdirSync(workflowDir, { recursive: true });
    }

    const workflowContent = `name: Build and Deploy Jekyll Site

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        
      - name: Setup Ruby
        uses: ruby/setup-ruby@v1
        with:
          ruby-version: '3.1'
          bundler-cache: true
          
      - name: Setup Pages
        id: pages
        uses: actions/configure-pages@v3
        
      - name: Build with Jekyll
        run: bundle exec jekyll build --baseurl "\${{ steps.pages.outputs.base_path }}"
        env:
          JEKYLL_ENV: production
          
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2

  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v2
`;

    fs.writeFileSync(workflowFile, workflowContent);
    this.addFix('Created GitHub Actions workflow for automated deployment');
  }

  // Generate deployment checklist
  generateDeploymentChecklist() {
    const checklist = `# GitHub Pages Deployment Checklist

## Pre-Deployment
- [ ] All tests pass (\`node test-deployment-readiness.js\`)
- [ ] Links validated (\`node validate-links.js\`)
- [ ] Forms tested end-to-end
- [ ] Cross-browser testing completed
- [ ] Accessibility requirements met
- [ ] Content reviewed and approved

## Repository Setup
- [ ] Repository created on GitHub
- [ ] Code pushed to main branch
- [ ] GitHub Pages enabled in repository settings
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate enabled

## Configuration
- [ ] _config.yml updated with correct URL
- [ ] Formspree forms configured with correct endpoints
- [ ] Email delivery tested to dog@cmejo.com
- [ ] Analytics configured (if desired)

## Post-Deployment
- [ ] Live site loads correctly
- [ ] All pages accessible
- [ ] Forms work with email delivery
- [ ] Mobile responsiveness verified
- [ ] SSL certificate working
- [ ] Search engine indexing configured

## Monitoring
- [ ] Set up uptime monitoring
- [ ] Configure error tracking
- [ ] Monitor form submissions
- [ ] Regular content updates planned

## Maintenance
- [ ] Regular dependency updates
- [ ] Content review schedule
- [ ] Backup strategy in place
- [ ] Documentation updated

Generated on: ${new Date().toISOString()}
`;

    fs.writeFileSync('DEPLOYMENT_CHECKLIST.md', checklist);
    this.addFix('Created deployment checklist');
  }

  // Main execution
  async run() {
    this.log('🚀 Preparing site for GitHub Pages deployment');
    this.log('='.repeat(60));

    this.checkJekyllConfig();
    this.checkGemfile();
    this.checkDeploymentFiles();
    this.checkSiteStructure();
    this.testBuild();
    this.createGitHubActions();
    this.generateDeploymentChecklist();

    // Generate summary report
    this.log('\n' + '='.repeat(60));
    this.log('GITHUB PAGES PREPARATION REPORT');
    this.log('='.repeat(60));

    this.log(`🔧 Fixes Applied: ${this.fixes.length}`);
    this.log(`⚠️  Warnings: ${this.warnings.length}`);
    this.log(`❌ Issues: ${this.issues.length}`);

    if (this.fixes.length > 0) {
      this.log('\nFixes Applied:');
      this.fixes.forEach(fix => this.log(`  • ${fix}`));
    }

    if (this.warnings.length > 0) {
      this.log('\nWarnings (recommended to address):');
      this.warnings.forEach(warning => this.log(`  • ${warning}`));
    }

    if (this.issues.length > 0) {
      this.log('\nIssues (must fix before deployment):');
      this.issues.forEach(issue => this.log(`  • ${issue}`));
      this.log('\n🚨 PLEASE FIX ISSUES BEFORE DEPLOYING', 'error');
      return false;
    } else {
      this.log('\n🎉 SITE IS READY FOR GITHUB PAGES DEPLOYMENT!', 'success');
      this.log('\nNext steps:');
      this.log('1. Commit and push all changes to GitHub');
      this.log('2. Enable GitHub Pages in repository settings');
      this.log('3. Configure custom domain (if applicable)');
      this.log('4. Test the live site');
      return true;
    }
  }
}

// Run if called directly
if (require.main === module) {
  const prep = new GitHubPagesPrep();
  prep.run().then(success => {
    process.exit(success ? 0 : 1);
  }).catch(error => {
    console.error('❌ GitHub Pages preparation failed:', error);
    process.exit(1);
  });
}

module.exports = GitHubPagesPrep;