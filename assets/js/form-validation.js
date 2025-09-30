// Enhanced form validation with accessibility features for prospective clients application

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('prospective-client-form');
  
  if (form) {
    // Add Bootstrap validation classes with accessibility enhancements
    form.addEventListener('submit', function(event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        
        // Focus on first invalid field
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) {
          firstInvalid.focus();
          
          // Announce error to screen readers
          const errorMessage = firstInvalid.nextElementSibling;
          if (errorMessage && errorMessage.classList.contains('invalid-feedback')) {
            errorMessage.setAttribute('role', 'alert');
            errorMessage.setAttribute('aria-live', 'polite');
          }
        }
      }
      form.classList.add('was-validated');
    });

    // Enhanced checkbox validation for required checkbox groups
    const requiredCheckboxGroups = [
      { name: 'mobilityAids', message: 'Please select at least one mobility aid option.' },
      { name: 'specificTasks', message: 'Please select at least one task you need assistance with.' }
    ];

    requiredCheckboxGroups.forEach(group => {
      const checkboxes = form.querySelectorAll(`input[name="${group.name}"]`);
      if (checkboxes.length > 0) {
        checkboxes.forEach(checkbox => {
          checkbox.addEventListener('change', function() {
            validateCheckboxGroup(group.name, group.message);
          });
        });
      }
    });

    // Phone number formatting
    const phoneInputs = form.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
      input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 6) {
          value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 3) {
          value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
        }
        e.target.value = value;
      });
    });

    // ZIP code validation
    const zipInput = form.querySelector('#zipCode');
    if (zipInput) {
      zipInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 5) {
          value = value.substring(0, 5) + '-' + value.substring(5, 9);
        }
        e.target.value = value;
      });
    }

    // Conditional field display
    const housingOwnership = form.querySelectorAll('input[name="housingOwnership"]');
    const petPolicyField = form.querySelector('#petPolicy').closest('.form-group');
    
    housingOwnership.forEach(radio => {
      radio.addEventListener('change', function() {
        if (this.value === 'rent') {
          petPolicyField.style.display = 'block';
          petPolicyField.querySelector('#petPolicy').setAttribute('required', 'required');
        } else {
          petPolicyField.style.display = 'none';
          petPolicyField.querySelector('#petPolicy').removeAttribute('required');
        }
      });
    });

    // Initially hide pet policy field
    if (petPolicyField) {
      petPolicyField.style.display = 'none';
    }

    // Form progress indicator
    addFormProgressIndicator();

    // Auto-save functionality (optional - saves to localStorage)
    enableAutoSave();
  }

  function validateCheckboxGroup(groupName, message) {
    const checkboxes = form.querySelectorAll(`input[name="${groupName}"]`);
    const checked = Array.from(checkboxes).some(cb => cb.checked);
    
    // Remove existing error message
    const existingError = form.querySelector(`.${groupName}-error`);
    if (existingError) {
      existingError.remove();
    }

    if (!checked) {
      // Add error message with accessibility attributes
      const errorDiv = document.createElement('div');
      errorDiv.className = `invalid-feedback ${groupName}-error`;
      errorDiv.textContent = message;
      errorDiv.style.display = 'block';
      errorDiv.setAttribute('role', 'alert');
      errorDiv.setAttribute('aria-live', 'polite');
      errorDiv.id = `${groupName}-error-message`;
      
      const lastCheckbox = checkboxes[checkboxes.length - 1];
      lastCheckbox.closest('.checkbox-group').appendChild(errorDiv);
      
      // Add invalid class and aria-describedby to checkboxes
      checkboxes.forEach(cb => {
        cb.classList.add('is-invalid');
        cb.setAttribute('aria-describedby', `${groupName}-error-message`);
        cb.setAttribute('aria-invalid', 'true');
      });
    } else {
      // Remove invalid class and aria attributes from checkboxes
      checkboxes.forEach(cb => {
        cb.classList.remove('is-invalid');
        cb.removeAttribute('aria-describedby');
        cb.setAttribute('aria-invalid', 'false');
      });
    }
  }

  function addFormProgressIndicator() {
    const sections = form.querySelectorAll('.form-section');
    let completedSections = 0;

    function updateProgress() {
      completedSections = 0;
      sections.forEach(section => {
        const requiredFields = section.querySelectorAll('[required]');
        const filledFields = Array.from(requiredFields).filter(field => {
          if (field.type === 'checkbox' || field.type === 'radio') {
            const groupName = field.name;
            return form.querySelector(`input[name="${groupName}"]:checked`);
          }
          return field.value.trim() !== '';
        });

        if (requiredFields.length > 0 && filledFields.length === requiredFields.length) {
          completedSections++;
          section.classList.add('section-complete');
        } else {
          section.classList.remove('section-complete');
        }
      });

      // Update progress indicator if it exists
      const progressBar = document.querySelector('.form-progress');
      if (progressBar) {
        const percentage = (completedSections / sections.length) * 100;
        progressBar.style.width = percentage + '%';
        progressBar.setAttribute('aria-valuenow', percentage);
      }
    }

    // Add event listeners to all form inputs
    const allInputs = form.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
      input.addEventListener('change', updateProgress);
      input.addEventListener('input', updateProgress);
    });

    // Initial progress check
    updateProgress();
  }

  function enableAutoSave() {
    const formData = {};
    const inputs = form.querySelectorAll('input, select, textarea');
    
    // Load saved data
    const savedData = localStorage.getItem('prospective-client-form-data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        Object.keys(parsedData).forEach(key => {
          const field = form.querySelector(`[name="${key}"]`);
          if (field) {
            if (field.type === 'checkbox' || field.type === 'radio') {
              if (parsedData[key] === field.value) {
                field.checked = true;
              }
            } else {
              field.value = parsedData[key];
            }
          }
        });
      } catch (e) {
        console.log('Error loading saved form data:', e);
      }
    }

    // Save data on input
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        if (this.type === 'checkbox' || this.type === 'radio') {
          if (this.checked) {
            formData[this.name] = this.value;
          }
        } else {
          formData[this.name] = this.value;
        }
        
        // Debounced save to localStorage
        clearTimeout(window.autoSaveTimeout);
        window.autoSaveTimeout = setTimeout(() => {
          localStorage.setItem('prospective-client-form-data', JSON.stringify(formData));
        }, 1000);
      });
    });

    // Clear saved data on successful submission
    form.addEventListener('submit', function() {
      if (form.checkValidity()) {
        localStorage.removeItem('prospective-client-form-data');
      }
    });
  }
});

// Utility functions for form submission handling
function showFormLoading() {
  const submitBtn = document.querySelector('#prospective-client-form button[type="submit"]');
  if (submitBtn) {
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Submitting...';
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-loading');
  }
}

function resetFormLoading() {
  const submitBtn = document.querySelector('#prospective-client-form button[type="submit"]');
  if (submitBtn) {
    submitBtn.innerHTML = 'Submit Application';
    submitBtn.disabled = false;
    submitBtn.classList.remove('btn-loading');
  }
}

function showFormError(message) {
  // Remove existing error message
  const existingError = document.querySelector('.form-error-message');
  if (existingError) {
    existingError.remove();
  }
  
  // Create error message element
  const errorDiv = document.createElement('div');
  errorDiv.className = 'alert alert-danger form-error-message';
  errorDiv.innerHTML = `
    <h4 class="alert-heading">Submission Error</h4>
    <p>${message}</p>
  `;
  
  // Insert error message before the submit button
  const submitBtn = document.querySelector('#prospective-client-form button[type="submit"]');
  if (submitBtn) {
    submitBtn.parentNode.insertBefore(errorDiv, submitBtn);
    
    // Scroll to error message
    errorDiv.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'center' 
    });
  }
}

// Enhanced form submission handling
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('prospective-client-form');
  
  if (form) {
    // Add progress bar to form
    addProgressBar();
    
    // Enhanced form submission with loading state and error handling
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }
      
      showFormLoading();
      
      // Submit form via fetch for better error handling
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
          window.location.href = '/application-success';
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
        showFormError('There was an error submitting your application: ' + error.message + '. Please try again or contact us directly at dog@cmejo.com.');
      })
      .finally(() => {
        resetFormLoading();
      });
    });
  }
});

function addProgressBar() {
  const form = document.getElementById('prospective-client-form');
  if (!form) return;
  
  // Create progress bar container
  const progressContainer = document.createElement('div');
  progressContainer.className = 'form-progress-container';
  progressContainer.innerHTML = '<div class="form-progress" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>';
  
  // Insert progress bar after the intro text
  const introText = form.previousElementSibling;
  if (introText && introText.classList.contains('alert')) {
    introText.parentNode.insertBefore(progressContainer, form);
  } else {
    form.parentNode.insertBefore(progressContainer, form);
  }
}

// Function to dynamically add new fields (for future expansion)
function addExpandableField(sectionId, fieldConfig) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  
  const fieldGroup = document.createElement('div');
  fieldGroup.className = 'form-group';
  
  let fieldHTML = '';
  
  switch (fieldConfig.type) {
    case 'text':
    case 'email':
    case 'tel':
    case 'date':
      fieldHTML = `
        <label for="${fieldConfig.id}" ${fieldConfig.required ? 'class="required"' : ''}>${fieldConfig.label}</label>
        <input type="${fieldConfig.type}" class="form-control" id="${fieldConfig.id}" name="${fieldConfig.name}" ${fieldConfig.required ? 'required' : ''}>
        ${fieldConfig.required ? '<div class="invalid-feedback">This field is required.</div>' : ''}
      `;
      break;
      
    case 'select':
      fieldHTML = `
        <label for="${fieldConfig.id}" ${fieldConfig.required ? 'class="required"' : ''}>${fieldConfig.label}</label>
        <select class="form-control" id="${fieldConfig.id}" name="${fieldConfig.name}" ${fieldConfig.required ? 'required' : ''}>
          <option value="">Select Option</option>
          ${fieldConfig.options.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join('')}
        </select>
        ${fieldConfig.required ? '<div class="invalid-feedback">Please select an option.</div>' : ''}
      `;
      break;
      
    case 'textarea':
      fieldHTML = `
        <label for="${fieldConfig.id}" ${fieldConfig.required ? 'class="required"' : ''}>${fieldConfig.label}</label>
        <textarea class="form-control" id="${fieldConfig.id}" name="${fieldConfig.name}" rows="${fieldConfig.rows || 3}" ${fieldConfig.required ? 'required' : ''}></textarea>
        ${fieldConfig.required ? '<div class="invalid-feedback">This field is required.</div>' : ''}
      `;
      break;
      
    case 'checkbox':
      fieldHTML = `
        <label ${fieldConfig.required ? 'class="required"' : ''}>${fieldConfig.label}</label>
        <div class="checkbox-group">
          ${fieldConfig.options.map(opt => `
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="${opt.id}" name="${fieldConfig.name}" value="${opt.value}">
              <label class="form-check-label" for="${opt.id}">${opt.text}</label>
            </div>
          `).join('')}
        </div>
        ${fieldConfig.required ? '<div class="invalid-feedback">Please select at least one option.</div>' : ''}
      `;
      break;
      
    case 'radio':
      fieldHTML = `
        <label ${fieldConfig.required ? 'class="required"' : ''}>${fieldConfig.label}</label>
        <div class="radio-group">
          ${fieldConfig.options.map(opt => `
            <div class="form-check">
              <input class="form-check-input" type="radio" id="${opt.id}" name="${fieldConfig.name}" value="${opt.value}" ${fieldConfig.required ? 'required' : ''}>
              <label class="form-check-label" for="${opt.id}">${opt.text}</label>
            </div>
          `).join('')}
        </div>
        ${fieldConfig.required ? '<div class="invalid-feedback">Please select an option.</div>' : ''}
      `;
      break;
  }
  
  fieldGroup.innerHTML = fieldHTML;
  
  // Insert before the expandable section comment or at the end of the section
  const expandableComment = section.querySelector('.expandable-section') || section.lastElementChild;
  section.insertBefore(fieldGroup, expandableComment);
  
  // Re-initialize form validation for new fields
  initializeFieldValidation(fieldGroup);
}

function initializeFieldValidation(container) {
  const form = document.getElementById('prospective-client-form');
  if (!form) return;
  
  // Add event listeners for new fields
  const inputs = container.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    if (input.type === 'tel') {
      input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 6) {
          value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 3) {
          value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
        }
        e.target.value = value;
      });
    }
    
    // Add to auto-save functionality
    input.addEventListener('input', function() {
      // Trigger auto-save update
      const event = new Event('input', { bubbles: true });
      form.dispatchEvent(event);
    });
  });
}