---
layout: page
title: Contact Us
subtitle: Get in touch with our service animal placement team
---

We're here to help answer your questions about our service animal placement program. Whether you're a prospective client, have questions about our training methods, or want to learn more about our mission, we'd love to hear from you.

## Send Us a Message

<a href="#contact-form" class="skip-link">Skip to contact form</a>

<form action="https://formspree.io/dog@cmejo.com" method="POST" id="contact-form" class="contact-form" role="form" aria-label="Contact Form">
  <div class="form-group">
    <label for="name">Name *</label>
    <input type="text" id="name" name="name" required class="form-control" placeholder="Your full name" aria-describedby="name-error" autocomplete="name">
    <div class="error-message" id="name-error"></div>
  </div>

  <div class="form-group">
    <label for="email">Email Address *</label>
    <input type="email" id="email" name="email" required class="form-control" placeholder="your.email@example.com" aria-describedby="email-error" autocomplete="email">
    <div class="error-message" id="email-error"></div>
  </div>

  <div class="form-group">
    <label for="subject">Subject *</label>
    <select id="subject" name="subject" required class="form-control" aria-describedby="subject-error">
      <option value="">Please select a subject</option>
      <option value="General Inquiry">General Inquiry</option>
      <option value="Prospective Client">Prospective Client Question</option>
      <option value="Training Program">Training Program Information</option>
      <option value="Volunteer Opportunities">Volunteer Opportunities</option>
      <option value="Donation Information">Donation Information</option>
      <option value="Other">Other</option>
    </select>
    <div class="error-message" id="subject-error"></div>
  </div>

  <div class="form-group">
    <label for="message">Message *</label>
    <textarea id="message" name="message" required class="form-control" rows="6" placeholder="Please share your questions or comments..." aria-describedby="message-error"></textarea>
    <div class="error-message" id="message-error"></div>
  </div>

  <div class="form-group">
    <input type="hidden" name="_subject" value="New Contact Form Submission">
    <input type="hidden" name="_next" value="{{ site.url }}/contact-success">
    <input type="hidden" name="_captcha" value="false">
    
    <button type="submit" class="btn btn-primary btn-lg" id="submit-btn">
      <span class="submit-text">Send Message</span>
      <span class="loading-text" style="display: none;">Sending...</span>
    </button>
  </div>

  <div class="form-feedback">
    <div class="success-message" id="success-message" style="display: none;">
      Thank you for your message! We'll get back to you within 24-48 hours.
    </div>
    <div class="error-message" id="form-error" style="display: none;">
      There was an error sending your message. Please try again or contact us directly at dog@cmejo.com.
    </div>
  </div>
</form>

## Alternative Contact Methods

If you prefer to reach out directly or are experiencing issues with the form above:

**Email:** [dog@cmejo.com](mailto:dog@cmejo.com)

**Response Time:** We typically respond to all inquiries within 24-48 hours during business days.

## Frequently Asked Questions

**Q: How long is the application process for a service animal?**  
A: The application and matching process typically takes 3-6 months, depending on your specific needs and our current training schedule.

**Q: Do you charge for service animals?**  
A: No, all of our service animals are placed at no cost to qualified clients. We believe financial barriers should never prevent someone from receiving the assistance they need.

**Q: What breeds do you work with?**  
A: We specialize in Spanish Water Dogs and Poodles, focusing on hypoallergenic breeds that work well in NYC environments.

**Q: Do you serve clients outside of NYC?**  
A: Currently, our program is focused on serving clients within the New York City area to ensure proper ongoing support and follow-up care.

---

*For urgent matters or if you don't receive a response within 48 hours, please don't hesitate to send a follow-up email to dog@cmejo.com.*

<style>
.contact-form {
  max-width: 600px;
  margin: 2rem 0;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-control:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.form-control.error {
  border-color: #dc3545;
}

.error-message {
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: none;
}

.error-message.show {
  display: block;
}

.success-message {
  color: #28a745;
  font-size: 1rem;
  padding: 1rem;
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  margin-top: 1rem;
}

.btn-primary {
  background-color: #007bff;
  border-color: #007bff;
  padding: 0.75rem 2rem;
  font-size: 1.1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-primary:hover {
  background-color: #0056b3;
  border-color: #0056b3;
}

.btn-primary:disabled {
  background-color: #6c757d;
  border-color: #6c757d;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .contact-form {
    margin: 1rem 0;
  }
  
  .form-control {
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitText = submitBtn.querySelector('.submit-text');
  const loadingText = submitBtn.querySelector('.loading-text');
  
  // Form validation
  function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(fieldName + '-error');
    
    // Clear previous error
    field.classList.remove('error');
    errorElement.classList.remove('show');
    
    if (field.hasAttribute('required') && !value) {
      showError(field, errorElement, 'This field is required.');
      return false;
    }
    
    if (fieldName === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        showError(field, errorElement, 'Please enter a valid email address.');
        return false;
      }
    }
    
    if (fieldName === 'name' && value && value.length < 2) {
      showError(field, errorElement, 'Please enter a valid name (at least 2 characters).');
      return false;
    }
    
    if (fieldName === 'message' && value && value.length < 10) {
      showError(field, errorElement, 'Please provide a more detailed message (at least 10 characters).');
      return false;
    }
    
    return true;
  }
  
  function showError(field, errorElement, message) {
    field.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
  
  // Real-time validation
  const formFields = form.querySelectorAll('input[required], select[required], textarea[required]');
  formFields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        validateField(field);
      }
    });
  });
  
  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate all fields
    let isValid = true;
    formFields.forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });
    
    if (!isValid) {
      return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    submitText.style.display = 'none';
    loadingText.style.display = 'inline';
    
    // Hide previous messages
    document.getElementById('success-message').style.display = 'none';
    document.getElementById('form-error').style.display = 'none';
    
    // Submit form
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        // Redirect to success page
        window.location.href = '/contact-success';
      } else {
        return response.json().then(data => {
          if (data.errors) {
            throw new Error(data.errors.map(error => error.message).join(', '));
          } else {
            throw new Error('Form submission failed');
          }
        });
      }
    })
    .catch(error => {
      console.error('Error:', error);
      const errorElement = document.getElementById('form-error');
      errorElement.textContent = 'There was an error sending your message: ' + error.message + '. Please try again or contact us directly at dog@cmejo.com.';
      errorElement.style.display = 'block';
      
      // Scroll to error message
      errorElement.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    })
    .finally(() => {
      // Reset button state
      submitBtn.disabled = false;
      submitText.style.display = 'inline';
      loadingText.style.display = 'none';
    });
  });
});
</script>