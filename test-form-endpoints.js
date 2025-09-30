#!/usr/bin/env node

// Simple test script to verify form endpoints
// Note: This will show "Invalid Referer" errors when run directly
// Use test-forms.html in a browser for proper testing

const https = require('https');
const querystring = require('querystring');

function testFormEndpoint(formData, description) {
  return new Promise((resolve, reject) => {
    const postData = querystring.stringify(formData);
    
    const options = {
      hostname: 'formspree.io',
      path: '/dog@cmejo.com',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
        'Accept': 'application/json'
      }
    };

    console.log(`\n🧪 Testing: ${description}`);
    console.log(`📤 Sending data to: https://${options.hostname}${options.path}`);
    
    const req = https.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log(`📊 Status Code: ${res.statusCode}`);
        
        try {
          const jsonData = JSON.parse(data);
          console.log(`✅ Response:`, jsonData);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          console.log(`📄 Raw Response:`, data);
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (e) => {
      console.error(`❌ Error: ${e.message}`);
      reject(e);
    });

    req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log('🚀 Starting Form Endpoint Tests');
  console.log('=' .repeat(50));
  console.log('⚠️  Note: "Invalid Referer" errors are expected when testing from command line');
  console.log('   Use test-forms.html in a browser for proper form testing');
  console.log('=' .repeat(50));

  try {
    // Test 1: Contact Form
    await testFormEndpoint({
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Form Test',
      message: 'This is a test message to verify form processing.',
      _subject: 'Contact Form Test Submission'
    }, 'Contact Form Submission');

    // Wait a moment between tests
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Test 2: Application Form (simplified)
    await testFormEndpoint({
      firstName: 'Test',
      lastName: 'Applicant',
      email: 'applicant@example.com',
      primaryDiagnosis: 'spinal-cord-injury',
      housingType: 'apartment',
      _subject: 'Application Form Test Submission'
    }, 'Application Form Submission');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }

  console.log('\n' + '=' .repeat(50));
  console.log('✅ Form endpoint tests completed');
  console.log('\n📧 For proper testing:');
  console.log('   1. Start Jekyll server: bundle exec jekyll serve');
  console.log('   2. Visit: http://localhost:4000/test-forms.html');
  console.log('   3. Submit test forms through the browser');
  console.log('   4. Check dog@cmejo.com for emails');
}

runTests();