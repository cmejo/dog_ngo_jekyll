# Form Processing Setup Guide

This document explains how to set up form processing and email integration for the service animal nonprofit website.

## Current Configuration

The website uses Formspree (https://formspree.io) for form processing and email delivery. Forms are configured to send emails to: **dog@cmejo.com**

### Forms Implemented

1. **Contact Form** (`/contact`)
   - Action: `https://formspree.io/dog@cmejo.com`
   - Success redirect: `/contact-success`
   - Fields: name, email, subject, message

2. **Prospective Client Application** (`/prospective-clients`)
   - Action: `https://formspree.io/dog@cmejo.com`
   - Success redirect: `/application-success`
   - Fields: Comprehensive application with personal, medical, and living situation information

## Formspree Setup Instructions

### Option 1: Free Formspree (Recommended for testing)

1. The forms are already configured to work with Formspree's free tier
2. First form submission will require email verification
3. Free tier includes:
   - 50 submissions per month
   - Basic spam protection
   - Email notifications

### Option 2: Formspree Pro (Recommended for production)

1. Sign up at https://formspree.io
2. Create a new project
3. Add forms for:
   - Contact form
   - Prospective client application
4. Update form actions with your specific form IDs:
   ```html
   <!-- Replace the current action URLs -->
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

## Form Features Implemented

### Validation
- Client-side validation for required fields
- Email format validation
- Custom validation for specific fields (name length, message length)
- Real-time validation feedback

### Error Handling
- Network error handling
- Server error handling with user-friendly messages
- Fallback contact information display
- Detailed error logging for debugging

### User Experience
- Loading states during submission
- Success/error message display
- Form reset after successful submission
- Accessibility features (ARIA labels, keyboard navigation)

### Security
- CSRF protection through Formspree
- Input sanitization
- Spam protection (can be enhanced with reCAPTCHA)

## Testing the Forms

### Manual Testing
1. Open `test-forms.html` in a web browser
2. Submit test forms with valid data
3. Check email delivery to dog@cmejo.com
4. Test error handling with invalid data

### Automated Testing
```bash
# Test form endpoints
curl -X POST https://formspree.io/dog@cmejo.com \
  -d "name=Test User" \
  -d "email=test@example.com" \
  -d "subject=Test" \
  -d "message=Test message"
```

## Email Configuration

### Current Setup
- **Recipient:** dog@cmejo.com
- **Subject Lines:**
  - Contact form: "New Contact Form Submission"
  - Application form: "New Prospective Client Application"

### Email Content
Forms include all submitted field data in a structured format. Hidden fields provide additional context:
- `_subject`: Custom email subject
- `_next`: Redirect URL after submission
- `_captcha`: Spam protection setting

## Troubleshooting

### Common Issues

1. **Forms not submitting**
   - Check browser console for JavaScript errors
   - Verify form action URLs are correct
   - Ensure required fields are filled

2. **Emails not received**
   - Check spam folder
   - Verify email address is correct
   - Confirm Formspree account is set up properly

3. **Validation errors**
   - Check field names match validation logic
   - Ensure required attributes are set correctly
   - Verify JavaScript is enabled

### Debug Mode
Add `?debug=1` to form URLs to see detailed submission information.

## Future Enhancements

### Potential Improvements
1. **reCAPTCHA Integration**
   ```html
   <div class="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
   ```

2. **File Upload Support**
   - Medical documentation
   - Reference letters
   - Photos

3. **Multi-step Forms**
   - Break long application into steps
   - Save progress locally
   - Step-by-step validation

4. **Email Templates**
   - Custom HTML email formatting
   - Automated response emails
   - Application status updates

## Maintenance

### Regular Tasks
1. Monitor form submission rates
2. Check email delivery success
3. Update spam protection as needed
4. Review and update validation rules

### Monthly Review
- Check Formspree usage statistics
- Review submitted applications
- Update form fields as needed
- Test all form functionality

## Support

For technical issues:
1. Check Formspree documentation: https://help.formspree.io
2. Review browser console for errors
3. Test with the provided test forms
4. Contact Formspree support if needed

For form modifications:
1. Update HTML form fields
2. Update validation JavaScript
3. Test thoroughly before deployment
4. Update this documentation