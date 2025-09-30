#!/usr/bin/env node

/**
 * Link validation script for Jekyll site
 * Validates both internal and external links
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { URL } = require('url');

class LinkValidator {
  constructor() {
    this.results = {
      internal: { passed: 0, failed: 0, links: [] },
      external: { passed: 0, failed: 0, links: [] },
      anchors: { passed: 0, failed: 0, links: [] }
    };
    this.checkedUrls = new Set();
  }

  log(message, type = 'info') {
    const symbols = {
      info: 'ℹ️',
      success: '✅',
      error: '❌',
      warning: '⚠️'
    };
    console.log(`${symbols[type]} ${message}`);
  }

  // Extract all links from markdown content
  extractLinks(content, filePath) {
    const links = [];
    
    // Markdown links [text](url)
    const markdownLinkRegex = /\[([^\]]*)\]\(([^)]+)\)/g;
    let match;
    
    while ((match = markdownLinkRegex.exec(content)) !== null) {
      links.push({
        text: match[1],
        url: match[2],
        type: 'markdown',
        file: filePath,
        line: this.getLineNumber(content, match.index)
      });
    }
    
    // HTML links <a href="url">
    const htmlLinkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>/gi;
    while ((match = htmlLinkRegex.exec(content)) !== null) {
      links.push({
        text: 'HTML link',
        url: match[1],
        type: 'html',
        file: filePath,
        line: this.getLineNumber(content, match.index)
      });
    }
    
    return links;
  }

  getLineNumber(content, index) {
    return content.substring(0, index).split('\n').length;
  }

  // Check if internal link target exists
  async validateInternalLink(link) {
    let targetPath = link.url;
    
    // Remove leading slash
    if (targetPath.startsWith('/')) {
      targetPath = targetPath.substring(1);
    }
    
    // Handle anchor links within the same page
    if (targetPath.startsWith('#')) {
      return this.validateAnchorLink(link);
    }
    
    // Handle links with anchors
    const [pathPart, anchor] = targetPath.split('#');
    targetPath = pathPart;
    
    // Skip empty paths
    if (!targetPath) {
      return { valid: true, message: 'Root path' };
    }
    
    // Check various possible file locations
    const possiblePaths = [
      targetPath,
      targetPath + '.md',
      targetPath + '/index.md',
      targetPath + '.html',
      targetPath + '/index.html',
      '_site/' + targetPath,
      '_site/' + targetPath + '/index.html'
    ];
    
    for (const possiblePath of possiblePaths) {
      if (fs.existsSync(possiblePath)) {
        // If there's an anchor, validate it exists in the target file
        if (anchor) {
          return this.validateAnchorInFile(possiblePath, anchor, link);
        }
        return { valid: true, message: `Found at ${possiblePath}` };
      }
    }
    
    return { valid: false, message: `Target not found: ${targetPath}` };
  }

  // Validate anchor links
  async validateAnchorLink(link) {
    const anchor = link.url.substring(1); // Remove #
    
    // Read the current file to check if anchor exists
    try {
      const content = fs.readFileSync(link.file, 'utf8');
      
      // Check for various anchor formats
      const anchorPatterns = [
        new RegExp(`id=["']${anchor}["']`, 'i'),
        new RegExp(`name=["']${anchor}["']`, 'i'),
        new RegExp(`^#{1,6}\\s+.*${anchor}`, 'im'), // Markdown headers
        new RegExp(`{#${anchor}}`, 'i') // Jekyll anchor syntax
      ];
      
      for (const pattern of anchorPatterns) {
        if (pattern.test(content)) {
          return { valid: true, message: 'Anchor found in file' };
        }
      }
      
      return { valid: false, message: `Anchor #${anchor} not found in ${link.file}` };
    } catch (error) {
      return { valid: false, message: `Error reading file: ${error.message}` };
    }
  }

  // Validate anchor in a specific file
  async validateAnchorInFile(filePath, anchor, link) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      
      const anchorPatterns = [
        new RegExp(`id=["']${anchor}["']`, 'i'),
        new RegExp(`name=["']${anchor}["']`, 'i'),
        new RegExp(`^#{1,6}\\s+.*${anchor}`, 'im'),
        new RegExp(`{#${anchor}}`, 'i')
      ];
      
      for (const pattern of anchorPatterns) {
        if (pattern.test(content)) {
          return { valid: true, message: `Anchor #${anchor} found in ${filePath}` };
        }
      }
      
      return { valid: false, message: `Anchor #${anchor} not found in ${filePath}` };
    } catch (error) {
      return { valid: false, message: `Error reading ${filePath}: ${error.message}` };
    }
  }

  // Check external URL
  async validateExternalLink(link) {
    if (this.checkedUrls.has(link.url)) {
      return { valid: true, message: 'Previously validated' };
    }
    
    return new Promise((resolve) => {
      try {
        const url = new URL(link.url);
        const client = url.protocol === 'https:' ? https : http;
        
        const options = {
          method: 'HEAD',
          timeout: 10000,
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; LinkValidator/1.0)'
          }
        };
        
        const req = client.request(link.url, options, (res) => {
          this.checkedUrls.add(link.url);
          
          if (res.statusCode >= 200 && res.statusCode < 400) {
            resolve({ valid: true, message: `Status: ${res.statusCode}` });
          } else if (res.statusCode >= 300 && res.statusCode < 400) {
            resolve({ valid: true, message: `Redirect: ${res.statusCode}` });
          } else {
            resolve({ valid: false, message: `HTTP ${res.statusCode}` });
          }
        });
        
        req.on('error', (error) => {
          resolve({ valid: false, message: error.message });
        });
        
        req.on('timeout', () => {
          req.destroy();
          resolve({ valid: false, message: 'Request timeout' });
        });
        
        req.end();
        
      } catch (error) {
        resolve({ valid: false, message: `Invalid URL: ${error.message}` });
      }
    });
  }

  // Categorize and validate a link
  async validateLink(link) {
    const url = link.url.trim();
    
    // Skip empty URLs
    if (!url) {
      return { valid: false, message: 'Empty URL' };
    }
    
    // External links
    if (url.startsWith('http://') || url.startsWith('https://')) {
      const result = await this.validateExternalLink(link);
      this.results.external.links.push({ ...link, ...result });
      if (result.valid) {
        this.results.external.passed++;
      } else {
        this.results.external.failed++;
      }
      return result;
    }
    
    // Email links
    if (url.startsWith('mailto:')) {
      const emailRegex = /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const valid = emailRegex.test(url);
      const result = { valid, message: valid ? 'Valid email format' : 'Invalid email format' };
      this.results.external.links.push({ ...link, ...result });
      if (valid) {
        this.results.external.passed++;
      } else {
        this.results.external.failed++;
      }
      return result;
    }
    
    // Anchor links
    if (url.startsWith('#')) {
      const result = await this.validateAnchorLink(link);
      this.results.anchors.links.push({ ...link, ...result });
      if (result.valid) {
        this.results.anchors.passed++;
      } else {
        this.results.anchors.failed++;
      }
      return result;
    }
    
    // Internal links
    const result = await this.validateInternalLink(link);
    this.results.internal.links.push({ ...link, ...result });
    if (result.valid) {
      this.results.internal.passed++;
    } else {
      this.results.internal.failed++;
    }
    return result;
  }

  // Scan all markdown files for links
  async scanFiles() {
    const files = [
      'index.md',
      'about.md',
      'contact.md',
      'privacy.md',
      'terms.md',
      'prospective-clients.md',
      'blog/index.md'
    ];
    
    // Add blog posts
    if (fs.existsSync('_posts')) {
      const posts = fs.readdirSync('_posts')
        .filter(file => file.endsWith('.md'))
        .map(file => path.join('_posts', file));
      files.push(...posts);
    }
    
    const allLinks = [];
    
    for (const file of files) {
      if (fs.existsSync(file)) {
        try {
          const content = fs.readFileSync(file, 'utf8');
          const links = this.extractLinks(content, file);
          allLinks.push(...links);
          this.log(`Scanned ${file}: found ${links.length} links`);
        } catch (error) {
          this.log(`Error reading ${file}: ${error.message}`, 'error');
        }
      } else {
        this.log(`File not found: ${file}`, 'warning');
      }
    }
    
    return allLinks;
  }

  // Run validation on all links
  async validateAllLinks() {
    this.log('🔍 Scanning files for links...');
    const links = await this.scanFiles();
    
    this.log(`\n📊 Found ${links.length} total links`);
    this.log('🔗 Validating links...\n');
    
    // Validate links with some delay to avoid overwhelming servers
    for (let i = 0; i < links.length; i++) {
      const link = links[i];
      const result = await this.validateLink(link);
      
      const status = result.valid ? '✅' : '❌';
      this.log(`${status} [${link.file}:${link.line}] ${link.url} - ${result.message}`);
      
      // Small delay for external links
      if (link.url.startsWith('http')) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
  }

  // Generate report
  generateReport() {
    this.log('\n' + '='.repeat(60));
    this.log('LINK VALIDATION REPORT');
    this.log('='.repeat(60));
    
    const totalPassed = this.results.internal.passed + this.results.external.passed + this.results.anchors.passed;
    const totalFailed = this.results.internal.failed + this.results.external.failed + this.results.anchors.failed;
    const totalLinks = totalPassed + totalFailed;
    
    this.log(`📊 Total Links: ${totalLinks}`);
    this.log(`✅ Passed: ${totalPassed}`);
    this.log(`❌ Failed: ${totalFailed}`);
    
    if (totalLinks > 0) {
      const successRate = ((totalPassed / totalLinks) * 100).toFixed(1);
      this.log(`📈 Success Rate: ${successRate}%`);
    }
    
    // Detailed breakdown
    this.log('\n📋 Breakdown by Type:');
    this.log(`  Internal Links: ${this.results.internal.passed}✅ / ${this.results.internal.failed}❌`);
    this.log(`  External Links: ${this.results.external.passed}✅ / ${this.results.external.failed}❌`);
    this.log(`  Anchor Links: ${this.results.anchors.passed}✅ / ${this.results.anchors.failed}❌`);
    
    // Show failed links
    if (totalFailed > 0) {
      this.log('\n🚨 FAILED LINKS:');
      
      [...this.results.internal.links, ...this.results.external.links, ...this.results.anchors.links]
        .filter(link => !link.valid)
        .forEach(link => {
          this.log(`  ❌ ${link.file}:${link.line} - ${link.url}`, 'error');
          this.log(`     ${link.message}`, 'error');
        });
    }
    
    // Save detailed report
    const reportData = {
      timestamp: new Date().toISOString(),
      summary: {
        total: totalLinks,
        passed: totalPassed,
        failed: totalFailed,
        successRate: totalLinks > 0 ? ((totalPassed / totalLinks) * 100).toFixed(1) : 0
      },
      results: this.results
    };
    
    fs.writeFileSync('link-validation-report.json', JSON.stringify(reportData, null, 2));
    this.log('\n📄 Detailed report saved to: link-validation-report.json');
    
    return totalFailed === 0;
  }

  // Main execution method
  async run() {
    this.log('🚀 Starting Link Validation');
    this.log('='.repeat(60));
    
    await this.validateAllLinks();
    return this.generateReport();
  }
}

// Run if called directly
if (require.main === module) {
  const validator = new LinkValidator();
  validator.run().then(success => {
    process.exit(success ? 0 : 1);
  }).catch(error => {
    console.error('❌ Link validation failed:', error);
    process.exit(1);
  });
}

module.exports = LinkValidator;