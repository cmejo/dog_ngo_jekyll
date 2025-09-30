#!/usr/bin/env node

/**
 * Comprehensive deployment readiness test script
 * Tests all forms, links, and site functionality before deployment
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { execSync } = require('child_process');

class DeploymentTester {
  constructor() {
    this.results = {
      passed: 0,
      failed: 0,
      warnings: 0,
      tests: []
    };
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const symbols = {
      info: 'ℹ️',
      success: '✅',
      error: '❌',
      warning: '⚠️'
    };
    console.log(`${symbols[type]} [${timestamp}] ${message}`);
  }

  addResult(testName, passed, message, type = 'test') {
    this.results.tests.push({
      name: testName,
      passed,
      message,
      type,
      timestamp: new Date().toISOString()
    });

    if (passed) {
      this.results.passed++;
      this.log(`${testName}: ${message}`, 'success');
    } else {
      if (type === 'warning') {
        this.results.warnings++;
        this.log(`${testName}: ${message}`, 'warning');
      } else {
        this.results.failed++;
        this.log(`${testName}: ${message}`, 'error');
      }
    }
  }

  // Test 1: Validate Jekyll configuration
  testJekyllConfig() {
    this.log('Testing Jekyll configuration...');
    
    try {
      const configPath = '_config.yml';
      if (!fs.existsSync(configPath)) {
        this.addResult('Jekyll Config', false, '_config.yml not found');
        return;
      }

      const config = fs.readFileSync(configPath, 'utf8');
      
      // Check required fields
      const requiredFields = [
        'title',
        'description',
        'author',
        'navbar-links',
        'social-network-links'
      ];

      let missingFields = [];
      requiredFields.forEach(field => {
        if (!config.includes(field)) {
          missingFields.push(field);
        }
      });

      if (missingFields.length > 0) {
        this.addResult('Jekyll Config', false, `Missing required fields: ${missingFields.join(', ')}`);
      } else {
        this.addResult('Jekyll Config', true, 'All required configuration fields present');
      }

      // Check for Beautiful Jekyll theme
      if (config.includes('daattali/beautiful-jekyll')) {
        this.addResult('Theme Configuration', true, 'Beautiful Jekyll theme properly configured');
      } else {
        this.addResult('Theme Configuration', false, 'Beautiful Jekyll theme not found in config');
      }

    } catch (error) {
      this.addResult('Jekyll Config', false, `Error reading config: ${error.message}`);
    }
  }

  // Test 2: Validate all required pages exist
  testRequiredPages() {
    this.log('Testing required pages...');
    
    const requiredPages = [
      'index.md',
      'about.md',
      'contact.md',
      'privacy.md',
      'terms.md',
      'prospective-clients.md',
      'blog/index.md'
    ];

    requiredPages.forEach(page => {
      if (fs.existsSync(page)) {
        this.addResult(`Page: ${page}`, true, 'Page exists');
      } else {
        this.addResult(`Page: ${page}`, false, 'Page missing');
      }
    });
  }

  // Test 3: Validate blog posts
  testBlogPosts() {
    this.log('Testing blog posts...');
    
    const postsDir = '_posts';
    if (!fs.existsSync(postsDir)) {
      this.addResult('Blog Posts', false, '_posts directory not found');
      return;
    }

    const posts = fs.readdirSync(postsDir).filter(file => file.endsWith('.md'));
    
    if (posts.length >= 3) {
      this.addResult('Blog Posts Count', true, `Found ${posts.length} blog posts`);
    } else {
      this.addResult('Blog Posts Count', false, `Only ${posts.length} blog posts found, need at least 3`);
    }

    // Validate post format
    posts.forEach(post => {
      try {
        const content = fs.readFileSync(path.join(postsDir, post), 'utf8');
        if (content.startsWith('---') && content.includes('title:') && content.includes('date:')) {
          this.addResult(`Post Format: ${post}`, true, 'Valid Jekyll post format');
        } else {
          this.addResult(`Post Format: ${post}`, false, 'Invalid Jekyll post format');
        }
      } catch (error) {
        this.addResult(`Post Format: ${post}`, false, `Error reading post: ${error.message}`);
      }
    });
  }

  // Test 4: Validate forms structure
  testFormsStructure() {
    this.log('Testing forms structure...');
    
    // Test contact form
    try {
      const contactContent = fs.readFileSync('contact.md', 'utf8');
      if (contactContent.includes('formspree.io') && contactContent.includes('dog@cmejo.com')) {
        this.addResult('Contact Form', true, 'Contact form properly configured');
      } else {
        this.addResult('Contact Form', false, 'Contact form missing or misconfigured');
      }
    } catch (error) {
      this.addResult('Contact Form', false, `Error reading contact.md: ${error.message}`);
    }

    // Test application form
    try {
      const appContent = fs.readFileSync('prospective-clients.md', 'utf8');
      if (appContent.includes('formspree.io') && appContent.includes('dog@cmejo.com')) {
        this.addResult('Application Form', true, 'Application form properly configured');
      } else {
        this.addResult('Application Form', false, 'Application form missing or misconfigured');
      }
    } catch (error) {
      this.addResult('Application Form', false, `Error reading prospective-clients.md: ${error.message}`);
    }
  }

  // Test 5: Validate internal links
  testInternalLinks() {
    this.log('Testing internal links...');
    
    const pages = [
      'index.md',
      'about.md',
      'contact.md',
      'privacy.md',
      'terms.md',
      'prospective-clients.md'
    ];

    pages.forEach(page => {
      if (!fs.existsSync(page)) return;
      
      try {
        const content = fs.readFileSync(page, 'utf8');
        
        // Find markdown links [text](url)
        const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
        let match;
        
        while ((match = linkRegex.exec(content)) !== null) {
          const linkUrl = match[2];
          
          // Skip external links and anchors
          if (linkUrl.startsWith('http') || linkUrl.startsWith('#') || linkUrl.startsWith('mailto:')) {
            continue;
          }
          
          // Check if internal link target exists
          let targetPath = linkUrl;
          if (targetPath.startsWith('/')) {
            targetPath = targetPath.substring(1);
          }
          
          // Add .md extension if not present and not a directory
          if (!targetPath.includes('.') && !fs.existsSync(targetPath)) {
            targetPath += '.md';
          }
          
          if (fs.existsSync(targetPath) || fs.existsSync(targetPath + '/index.md')) {
            this.addResult(`Internal Link: ${linkUrl}`, true, `Link target exists`);
          } else {
            this.addResult(`Internal Link: ${linkUrl}`, false, `Link target not found in ${page}`);
          }
        }
      } catch (error) {
        this.addResult(`Internal Links: ${page}`, false, `Error reading page: ${error.message}`);
      }
    });
  }

  // Test 6: Validate CSS and JS assets
  testAssets() {
    this.log('Testing assets...');
    
    const requiredAssets = [
      'assets/css/mobile-accessibility.css',
      'assets/js/form-validation.js'
    ];

    requiredAssets.forEach(asset => {
      if (fs.existsSync(asset)) {
        this.addResult(`Asset: ${asset}`, true, 'Asset exists');
        
        // Basic syntax check for CSS
        if (asset.endsWith('.css')) {
          try {
            const content = fs.readFileSync(asset, 'utf8');
            // Basic CSS validation - check for balanced braces
            const openBraces = (content.match(/{/g) || []).length;
            const closeBraces = (content.match(/}/g) || []).length;
            
            if (openBraces === closeBraces) {
              this.addResult(`CSS Syntax: ${asset}`, true, 'CSS syntax appears valid');
            } else {
              this.addResult(`CSS Syntax: ${asset}`, false, 'CSS syntax errors detected');
            }
          } catch (error) {
            this.addResult(`CSS Syntax: ${asset}`, false, `Error reading CSS: ${error.message}`);
          }
        }
      } else {
        this.addResult(`Asset: ${asset}`, false, 'Asset missing');
      }
    });
  }

  // Test 7: Check for GitHub Pages compatibility
  testGitHubPagesCompatibility() {
    this.log('Testing GitHub Pages compatibility...');
    
    // Check Gemfile for GitHub Pages gem
    if (fs.existsSync('Gemfile')) {
      const gemfile = fs.readFileSync('Gemfile', 'utf8');
      if (gemfile.includes('github-pages') || gemfile.includes('jekyll')) {
        this.addResult('Gemfile', true, 'Jekyll/GitHub Pages gems configured');
      } else {
        this.addResult('Gemfile', false, 'Missing Jekyll or GitHub Pages gems');
      }
    } else {
      this.addResult('Gemfile', false, 'Gemfile not found');
    }

    // Check for unsupported plugins
    const config = fs.readFileSync('_config.yml', 'utf8');
    const unsupportedPlugins = [
      'jekyll-admin',
      'jekyll-babel',
      'jekyll-coffeescript'
    ];

    let hasUnsupported = false;
    unsupportedPlugins.forEach(plugin => {
      if (config.includes(plugin)) {
        this.addResult('GitHub Pages Plugin', false, `Unsupported plugin: ${plugin}`);
        hasUnsupported = true;
      }
    });

    if (!hasUnsupported) {
      this.addResult('GitHub Pages Plugins', true, 'No unsupported plugins detected');
    }
  }

  // Test 8: Validate accessibility features
  testAccessibility() {
    this.log('Testing accessibility features...');
    
    // Check if accessibility CSS exists
    if (fs.existsSync('assets/css/mobile-accessibility.css')) {
      const css = fs.readFileSync('assets/css/mobile-accessibility.css', 'utf8');
      
      // Check for common accessibility features
      const accessibilityFeatures = [
        'focus',
        'aria-',
        'screen-reader',
        '@media (prefers-reduced-motion)',
        'outline'
      ];

      let foundFeatures = 0;
      accessibilityFeatures.forEach(feature => {
        if (css.includes(feature)) {
          foundFeatures++;
        }
      });

      if (foundFeatures >= 2) {
        this.addResult('Accessibility CSS', true, `Found ${foundFeatures} accessibility features`);
      } else {
        this.addResult('Accessibility CSS', false, `Only ${foundFeatures} accessibility features found`, 'warning');
      }
    } else {
      this.addResult('Accessibility CSS', false, 'Accessibility CSS file not found', 'warning');
    }
  }

  // Test 9: Build test
  testBuild() {
    this.log('Testing Jekyll build...');
    
    try {
      // Try to build the site
      execSync('bundle exec jekyll build --safe', { 
        stdio: 'pipe',
        timeout: 30000 
      });
      
      // Check if _site directory was created
      if (fs.existsSync('_site') && fs.existsSync('_site/index.html')) {
        this.addResult('Jekyll Build', true, 'Site builds successfully');
        
        // Check if key pages were generated
        const generatedPages = [
          '_site/index.html',
          '_site/about/index.html',
          '_site/contact/index.html',
          '_site/blog/index.html'
        ];
        
        let generatedCount = 0;
        generatedPages.forEach(page => {
          if (fs.existsSync(page)) {
            generatedCount++;
          }
        });
        
        if (generatedCount === generatedPages.length) {
          this.addResult('Generated Pages', true, 'All key pages generated successfully');
        } else {
          this.addResult('Generated Pages', false, `Only ${generatedCount}/${generatedPages.length} pages generated`);
        }
        
      } else {
        this.addResult('Jekyll Build', false, 'Build completed but _site directory missing or empty');
      }
      
    } catch (error) {
      this.addResult('Jekyll Build', false, `Build failed: ${error.message}`);
    }
  }

  // Generate final report
  generateReport() {
    this.log('\n' + '='.repeat(60));
    this.log('DEPLOYMENT READINESS REPORT');
    this.log('='.repeat(60));
    
    this.log(`✅ Passed: ${this.results.passed}`);
    this.log(`❌ Failed: ${this.results.failed}`);
    this.log(`⚠️  Warnings: ${this.results.warnings}`);
    this.log(`📊 Total Tests: ${this.results.tests.length}`);
    
    const successRate = ((this.results.passed / this.results.tests.length) * 100).toFixed(1);
    this.log(`📈 Success Rate: ${successRate}%`);
    
    if (this.results.failed === 0) {
      this.log('\n🎉 SITE IS READY FOR DEPLOYMENT!', 'success');
    } else {
      this.log('\n🚨 DEPLOYMENT ISSUES DETECTED - PLEASE FIX BEFORE DEPLOYING', 'error');
      
      this.log('\nFailed Tests:');
      this.results.tests
        .filter(test => !test.passed && test.type !== 'warning')
        .forEach(test => {
          this.log(`  - ${test.name}: ${test.message}`, 'error');
        });
    }
    
    if (this.results.warnings > 0) {
      this.log('\nWarnings (recommended to fix):');
      this.results.tests
        .filter(test => test.type === 'warning')
        .forEach(test => {
          this.log(`  - ${test.name}: ${test.message}`, 'warning');
        });
    }
    
    // Save detailed report
    const reportData = {
      timestamp: new Date().toISOString(),
      summary: {
        passed: this.results.passed,
        failed: this.results.failed,
        warnings: this.results.warnings,
        total: this.results.tests.length,
        successRate: successRate
      },
      tests: this.results.tests
    };
    
    fs.writeFileSync('deployment-test-report.json', JSON.stringify(reportData, null, 2));
    this.log('\n📄 Detailed report saved to: deployment-test-report.json');
  }

  // Run all tests
  async runAllTests() {
    this.log('🚀 Starting Deployment Readiness Tests');
    this.log('='.repeat(60));
    
    this.testJekyllConfig();
    this.testRequiredPages();
    this.testBlogPosts();
    this.testFormsStructure();
    this.testInternalLinks();
    this.testAssets();
    this.testGitHubPagesCompatibility();
    this.testAccessibility();
    this.testBuild();
    
    this.generateReport();
    
    return this.results.failed === 0;
  }
}

// Run tests if called directly
if (require.main === module) {
  const tester = new DeploymentTester();
  tester.runAllTests().then(success => {
    process.exit(success ? 0 : 1);
  }).catch(error => {
    console.error('❌ Test runner failed:', error);
    process.exit(1);
  });
}

module.exports = DeploymentTester;