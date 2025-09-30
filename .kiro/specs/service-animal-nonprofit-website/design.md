# Design Document

## Overview

This Jekyll website will serve as the digital presence for a nonprofit organization focused on placing trained service animals with individuals who have spinal cord injuries and neurological movement disorders. The site will be built using the Beautiful Jekyll theme, providing a professional, accessible, and mobile-responsive platform for client outreach, education, and application processing.

The website will emphasize the organization's unique approach of using hypoallergenic dogs (Spanish Water Dogs and Poodles) specifically for NYC clients, highlighting the founder's personal experience and the innovative college partnership training program.

## Architecture

### Technology Stack
- **Static Site Generator**: Jekyll 4.x
- **Theme**: Beautiful Jekyll (https://github.com/daattali/beautiful-jekyll)
- **Hosting**: GitHub Pages compatible
- **Forms**: Formspree or Netlify Forms for contact and application forms
- **Email Integration**: Forms will send to dog@cmejo.com

### Site Structure
```
/
├── _config.yml (Jekyll configuration)
├── index.md (Homepage)
├── about.md
├── contact.md
├── privacy.md
├── terms.md
├── prospective-clients.md
├── blog/
│   └── index.md
├── _posts/
│   ├── 2024-01-01-service-animal-facts-1.md
│   ├── 2024-01-02-service-animal-facts-2.md
│   └── 2024-01-03-service-animal-facts-3.md
├── assets/
│   └── img/
└── _includes/
    └── custom-forms.html
```

## Components and Interfaces

### Navigation Structure
- **Primary Navigation**: Home, About, Prospective Clients, Blog, Contact
- **Footer Navigation**: Privacy Policy, Terms of Service
- **Mobile Navigation**: Responsive hamburger menu (provided by Beautiful Jekyll theme)

### Page Components

#### Homepage
- Hero section with mission statement
- Brief overview of services
- Call-to-action buttons for prospective clients and learning more
- Featured content from blog

#### About Page
- Organization mission and vision
- Founder's story and personal experience with SCI
- Explanation of the Spanish Water Dog choice
- College partnership program description
- "Patient zero" story with Dudley

#### Contact Page
- Contact form with fields:
  - Name (required)
  - Email (required)
  - Subject (required)
  - Message (required)
- Organization contact information
- Form submission to dog@cmejo.com

#### Prospective Clients Page
- Comprehensive application form with expandable field structure:
  - Personal Information section
  - Medical Information section
  - Living Situation section
  - Service Animal Needs section
  - References section
- Form designed to be easily modified with additional fields
- Clear instructions and expectations

#### Blog Page
- List view of all blog posts
- Pagination if needed
- Categories/tags for organization

#### Privacy Policy & Terms Pages
- Standard nonprofit privacy policy template
- Terms of service appropriate for service animal placement
- GDPR and accessibility considerations

### Form Integration

#### Contact Form
```html
<form action="https://formspree.io/f/{form-id}" method="POST">
  <input type="email" name="email" required>
  <input type="text" name="name" required>
  <input type="text" name="subject" required>
  <textarea name="message" required></textarea>
  <input type="submit" value="Send Message">
</form>
```

#### Prospective Client Application Form
- Multi-section form with logical groupings
- Progressive disclosure for complex sections
- Client-side validation for required fields
- Server-side processing through form service
- Confirmation page after submission

## Data Models

### Blog Post Structure
```yaml
---
layout: post
title: "Post Title"
subtitle: "Post Subtitle"
date: YYYY-MM-DD
author: "Author Name"
tags: [service-animals, facts, education]
---
```

### Site Configuration
```yaml
# _config.yml structure
title: "Service Animal Placement Nonprofit"
description: "Placing trained service animals with individuals who have spinal cord injuries and neurological disorders in NYC"
url: "https://organization-name.github.io"
author:
  name: "Organization Name"
  email: "dog@cmejo.com"

# Beautiful Jekyll theme settings
navbar-links:
  About: "about"
  Prospective Clients: "prospective-clients"
  Blog: "blog"
  Contact: "contact"

# Social media and contact
social-network-links:
  email: "dog@cmejo.com"
```

### Form Data Structure
- Contact forms will capture: name, email, subject, message, timestamp
- Prospective client forms will capture: comprehensive application data (structure to be defined based on nonprofit needs)

## Error Handling

### Form Validation
- Client-side validation for required fields and email format
- Server-side validation through form processing service
- User-friendly error messages for validation failures
- Success confirmation pages for successful submissions

### 404 Error Handling
- Custom 404 page with navigation back to main site
- Helpful links to main sections
- Contact information for assistance

### Form Submission Errors
- Graceful handling of form service outages
- Fallback contact information display
- Retry mechanisms where appropriate

## Testing Strategy

### Cross-Browser Testing
- Test on major browsers: Chrome, Firefox, Safari, Edge
- Mobile browser testing on iOS and Android
- Accessibility testing with screen readers

### Form Testing
- Test all form submissions end-to-end
- Verify email delivery to dog@cmejo.com
- Test form validation (both client and server-side)
- Test mobile form usability

### Content Testing
- Verify all links work correctly
- Test responsive design on various screen sizes
- Validate HTML and CSS
- Test page load speeds

### Accessibility Testing
- WCAG 2.1 AA compliance verification
- Keyboard navigation testing
- Screen reader compatibility
- Color contrast validation
- Alt text for all images

### Performance Testing
- Page load speed optimization
- Image optimization
- Mobile performance testing
- Core Web Vitals assessment

## Security Considerations

### Form Security
- CSRF protection through form service
- Input sanitization and validation
- Rate limiting on form submissions
- Spam protection (reCAPTCHA if needed)

### Privacy Protection
- Secure handling of personal information in forms
- HTTPS enforcement
- Privacy policy compliance
- Data retention policies

## Deployment Strategy

### GitHub Pages Deployment
- Repository setup for GitHub Pages
- Automated deployment on push to main branch
- Custom domain configuration if needed
- SSL certificate setup

### Content Management
- Markdown-based content for easy editing
- Git-based workflow for content updates
- Documentation for non-technical content updates