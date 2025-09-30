---
layout: page
title: Prospective Clients
subtitle: Service Animal Application
css: "/assets/css/custom-forms.css"
js: "/assets/js/form-validation.js"
---

# Service Animal Application

Thank you for your interest in our service animal placement program. We specialize in placing trained Spanish Water Dogs and Poodles with individuals who have spinal cord injuries, cerebral palsy, Multiple Sclerosis, and similar neurological movement disorders in the NYC area.

Our services are provided at **no cost** to qualified clients. Please complete this comprehensive application to help us understand your needs and determine if our program is a good fit for you.

<div class="alert alert-info" role="alert">
  <strong>Note:</strong> All information provided will be kept confidential and used solely for the purpose of evaluating your application for our service animal program.
</div>

## Application Form

<a href="#prospective-client-form" class="skip-link">Skip to application form</a>

<form action="https://formspree.io/dog@cmejo.com" method="POST" id="prospective-client-form" class="needs-validation" novalidate role="form" aria-label="Service Animal Application Form">
  
  <!-- Personal Information Section -->
  <div class="form-section" role="group" aria-labelledby="personal-info-header">
    <h3 class="section-header" id="personal-info-header">Personal Information</h3>
    
    <div class="row">
      <div class="col-md-6">
        <div class="form-group">
          <label for="firstName" class="required">First Name</label>
          <input type="text" class="form-control" id="firstName" name="firstName" required aria-describedby="firstName-error" autocomplete="given-name">
          <div class="invalid-feedback" id="firstName-error">Please provide your first name.</div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group">
          <label for="lastName" class="required">Last Name</label>
          <input type="text" class="form-control" id="lastName" name="lastName" required aria-describedby="lastName-error" autocomplete="family-name">
          <div class="invalid-feedback" id="lastName-error">Please provide your last name.</div>
        </div>
      </div>
    </div>

    <div class="row">
      <div class="col-md-6">
        <div class="form-group">
          <label for="email" class="required">Email Address</label>
          <input type="email" class="form-control" id="email" name="email" required aria-describedby="email-error" autocomplete="email">
          <div class="invalid-feedback" id="email-error">Please provide a valid email address.</div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group">
          <label for="phone" class="required">Phone Number</label>
          <input type="tel" class="form-control" id="phone" name="phone" required aria-describedby="phone-error" autocomplete="tel">
          <div class="invalid-feedback" id="phone-error">Please provide your phone number.</div>
        </div>
      </div>
    </div>

    <div class="form-group">
      <label for="dateOfBirth" class="required">Date of Birth</label>
      <input type="date" class="form-control" id="dateOfBirth" name="dateOfBirth" required aria-describedby="dateOfBirth-error" autocomplete="bday">
      <div class="invalid-feedback" id="dateOfBirth-error">Please provide your date of birth.</div>
    </div>

    <div class="form-group">
      <label for="address" class="required">Street Address</label>
      <input type="text" class="form-control" id="address" name="address" required aria-describedby="address-error" autocomplete="street-address">
      <div class="invalid-feedback" id="address-error">Please provide your street address.</div>
    </div>

    <div class="row">
      <div class="col-md-6">
        <div class="form-group">
          <label for="city" class="required">City</label>
          <input type="text" class="form-control" id="city" name="city" required>
          <div class="invalid-feedback">Please provide your city.</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="form-group">
          <label for="state" class="required">State</label>
          <select class="form-control" id="state" name="state" required>
            <option value="">Select State</option>
            <option value="NY">New York</option>
            <option value="NJ">New Jersey</option>
            <option value="CT">Connecticut</option>
            <!-- Add other states as needed -->
          </select>
          <div class="invalid-feedback">Please select your state.</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="form-group">
          <label for="zipCode" class="required">ZIP Code</label>
          <input type="text" class="form-control" id="zipCode" name="zipCode" pattern="[0-9]{5}(-[0-9]{4})?" required>
          <div class="invalid-feedback">Please provide a valid ZIP code.</div>
        </div>
      </div>
    </div>

    <div class="form-group">
      <label for="emergencyContact">Emergency Contact Name</label>
      <input type="text" class="form-control" id="emergencyContact" name="emergencyContact">
    </div>

    <div class="form-group">
      <label for="emergencyPhone">Emergency Contact Phone</label>
      <input type="tel" class="form-control" id="emergencyPhone" name="emergencyPhone">
    </div>
  </div>

  <!-- Medical Information Section -->
  <div class="form-section" role="group" aria-labelledby="medical-info-header">
    <h3 class="section-header" id="medical-info-header">Medical Information</h3>
    
    <div class="form-group">
      <label for="primaryDiagnosis" class="required">Primary Diagnosis</label>
      <select class="form-control" id="primaryDiagnosis" name="primaryDiagnosis" required>
        <option value="">Select Primary Diagnosis</option>
        <option value="spinal-cord-injury">Spinal Cord Injury</option>
        <option value="cerebral-palsy">Cerebral Palsy</option>
        <option value="multiple-sclerosis">Multiple Sclerosis</option>
        <option value="other-neurological">Other Neurological Disorder</option>
      </select>
      <div class="invalid-feedback">Please select your primary diagnosis.</div>
    </div>

    <div class="form-group">
      <label for="diagnosisDetails">Please provide details about your condition and how it affects your mobility</label>
      <textarea class="form-control" id="diagnosisDetails" name="diagnosisDetails" rows="4" placeholder="Describe your condition, level of injury (if applicable), and specific mobility challenges..."></textarea>
    </div>

    <div class="form-group">
      <label for="mobilityAids" class="required">Current Mobility Aids</label>
      <div class="checkbox-group">
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="wheelchair" name="mobilityAids" value="wheelchair">
          <label class="form-check-label" for="wheelchair">Wheelchair (Manual)</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="powerChair" name="mobilityAids" value="powerChair">
          <label class="form-check-label" for="powerChair">Power Wheelchair</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="walker" name="mobilityAids" value="walker">
          <label class="form-check-label" for="walker">Walker</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="crutches" name="mobilityAids" value="crutches">
          <label class="form-check-label" for="crutches">Crutches</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="cane" name="mobilityAids" value="cane">
          <label class="form-check-label" for="cane">Cane</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="noAids" name="mobilityAids" value="none">
          <label class="form-check-label" for="noAids">None</label>
        </div>
      </div>
    </div>

    <div class="form-group">
      <label for="physicianName">Primary Physician Name</label>
      <input type="text" class="form-control" id="physicianName" name="physicianName">
    </div>

    <div class="form-group">
      <label for="physicianPhone">Primary Physician Phone</label>
      <input type="tel" class="form-control" id="physicianPhone" name="physicianPhone">
    </div>

    <div class="form-group">
      <label for="allergies">Known Allergies (especially to animals)</label>
      <textarea class="form-control" id="allergies" name="allergies" rows="2" placeholder="List any known allergies, particularly to dogs or other animals..."></textarea>
    </div>

    <div class="form-group">
      <label for="medications">Current Medications</label>
      <textarea class="form-control" id="medications" name="medications" rows="3" placeholder="List current medications that might affect your ability to care for a service animal..."></textarea>
    </div>
  </div>

  <!-- Living Situation Section -->
  <div class="form-section" role="group" aria-labelledby="living-situation-header">
    <h3 class="section-header" id="living-situation-header">Living Situation</h3>
    
    <div class="form-group">
      <label for="housingType" class="required">Type of Housing</label>
      <select class="form-control" id="housingType" name="housingType" required>
        <option value="">Select Housing Type</option>
        <option value="apartment">Apartment</option>
        <option value="house">House</option>
        <option value="condo">Condominium</option>
        <option value="assisted-living">Assisted Living Facility</option>
        <option value="other">Other</option>
      </select>
      <div class="invalid-feedback">Please select your housing type.</div>
    </div>

    <div class="form-group">
      <label for="housingOwnership" class="required">Housing Status</label>
      <div class="radio-group">
        <div class="form-check">
          <input class="form-check-input" type="radio" id="own" name="housingOwnership" value="own" required>
          <label class="form-check-label" for="own">Own</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="rent" name="housingOwnership" value="rent" required>
          <label class="form-check-label" for="rent">Rent</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="family" name="housingOwnership" value="family">
          <label class="form-check-label" for="family">Live with Family</label>
        </div>
      </div>
      <div class="invalid-feedback">Please select your housing status.</div>
    </div>

    <div class="form-group">
      <label for="petPolicy">Pet Policy (if renting)</label>
      <textarea class="form-control" id="petPolicy" name="petPolicy" rows="2" placeholder="Describe your landlord's pet policy and any restrictions..."></textarea>
    </div>

    <div class="form-group">
      <label for="householdMembers" class="required">Number of People in Household</label>
      <select class="form-control" id="householdMembers" name="householdMembers" required>
        <option value="">Select Number</option>
        <option value="1">1 (Just me)</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5+">5 or more</option>
      </select>
      <div class="invalid-feedback">Please select the number of household members.</div>
    </div>

    <div class="form-group">
      <label for="householdDetails">Household Member Details</label>
      <textarea class="form-control" id="householdDetails" name="householdDetails" rows="3" placeholder="Describe other household members, their ages, and their comfort level with dogs..."></textarea>
    </div>

    <div class="form-group">
      <label for="currentPets">Current Pets</label>
      <textarea class="form-control" id="currentPets" name="currentPets" rows="2" placeholder="List any current pets, their breeds, ages, and temperament..."></textarea>
    </div>

    <div class="form-group">
      <label for="yardAccess" class="required">Outdoor Access</label>
      <div class="radio-group">
        <div class="form-check">
          <input class="form-check-input" type="radio" id="privateYard" name="yardAccess" value="private-yard" required>
          <label class="form-check-label" for="privateYard">Private Yard</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="sharedYard" name="yardAccess" value="shared-yard">
          <label class="form-check-label" for="sharedYard">Shared Yard/Courtyard</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="nearbyPark" name="yardAccess" value="nearby-park">
          <label class="form-check-label" for="nearbyPark">Nearby Park/Public Space</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="noOutdoor" name="yardAccess" value="none">
          <label class="form-check-label" for="noOutdoor">No Easy Outdoor Access</label>
        </div>
      </div>
      <div class="invalid-feedback">Please select your outdoor access situation.</div>
    </div>
  </div>

  <!-- Service Animal Needs Section -->
  <div class="form-section" role="group" aria-labelledby="service-animal-needs-header">
    <h3 class="section-header" id="service-animal-needs-header">Service Animal Needs</h3>
    
    <div class="form-group">
      <label for="specificTasks" class="required">Specific Tasks Needed</label>
      <div class="checkbox-group">
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="mobility" name="specificTasks" value="mobility-assistance">
          <label class="form-check-label" for="mobility">Mobility Assistance (balance, stability)</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="wheelchair" name="specificTasks" value="wheelchair-assistance">
          <label class="form-check-label" for="wheelchair">Wheelchair Assistance</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="retrieval" name="specificTasks" value="item-retrieval">
          <label class="form-check-label" for="retrieval">Item Retrieval</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="opening" name="specificTasks" value="door-opening">
          <label class="form-check-label" for="opening">Door/Drawer Opening</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="emergency" name="specificTasks" value="emergency-response">
          <label class="form-check-label" for="emergency">Emergency Response</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="other-tasks" name="specificTasks" value="other">
          <label class="form-check-label" for="other-tasks">Other (please specify below)</label>
        </div>
      </div>
      <div class="invalid-feedback">Please select at least one task you need assistance with.</div>
    </div>

    <div class="form-group">
      <label for="taskDetails">Additional Task Details</label>
      <textarea class="form-control" id="taskDetails" name="taskDetails" rows="4" placeholder="Describe specific tasks you need help with and any other requirements..."></textarea>
    </div>

    <div class="form-group">
      <label for="previousExperience">Previous Experience with Service Animals</label>
      <textarea class="form-control" id="previousExperience" name="previousExperience" rows="3" placeholder="Describe any previous experience with service animals, therapy animals, or pets..."></textarea>
    </div>

    <div class="form-group">
      <label for="timeline" class="required">Preferred Timeline</label>
      <select class="form-control" id="timeline" name="timeline" required>
        <option value="">Select Timeline</option>
        <option value="immediate">Immediate (within 3 months)</option>
        <option value="6-months">Within 6 months</option>
        <option value="1-year">Within 1 year</option>
        <option value="flexible">Flexible - whenever a match is available</option>
      </select>
      <div class="invalid-feedback">Please select your preferred timeline.</div>
    </div>

    <div class="form-group">
      <label for="hypoallergenic" class="required">Hypoallergenic Requirements</label>
      <div class="radio-group">
        <div class="form-check">
          <input class="form-check-input" type="radio" id="hypoRequired" name="hypoallergenic" value="required" required>
          <label class="form-check-label" for="hypoRequired">Hypoallergenic dog required due to allergies</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="hypoPreferred" name="hypoallergenic" value="preferred">
          <label class="form-check-label" for="hypoPreferred">Hypoallergenic dog preferred</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="hypoNotNeeded" name="hypoallergenic" value="not-needed">
          <label class="form-check-label" for="hypoNotNeeded">No hypoallergenic requirements</label>
        </div>
      </div>
      <div class="invalid-feedback">Please select your hypoallergenic requirements.</div>
    </div>
  </div>

  <!-- References Section -->
  <div class="form-section" role="group" aria-labelledby="references-header">
    <h3 class="section-header" id="references-header">References</h3>
    
    <div class="row">
      <div class="col-md-6">
        <h4>Reference 1</h4>
        <div class="form-group">
          <label for="ref1Name">Name</label>
          <input type="text" class="form-control" id="ref1Name" name="ref1Name">
        </div>
        <div class="form-group">
          <label for="ref1Relationship">Relationship</label>
          <input type="text" class="form-control" id="ref1Relationship" name="ref1Relationship">
        </div>
        <div class="form-group">
          <label for="ref1Phone">Phone</label>
          <input type="tel" class="form-control" id="ref1Phone" name="ref1Phone">
        </div>
        <div class="form-group">
          <label for="ref1Email">Email</label>
          <input type="email" class="form-control" id="ref1Email" name="ref1Email">
        </div>
      </div>
      
      <div class="col-md-6">
        <h4>Reference 2</h4>
        <div class="form-group">
          <label for="ref2Name">Name</label>
          <input type="text" class="form-control" id="ref2Name" name="ref2Name">
        </div>
        <div class="form-group">
          <label for="ref2Relationship">Relationship</label>
          <input type="text" class="form-control" id="ref2Relationship" name="ref2Relationship">
        </div>
        <div class="form-group">
          <label for="ref2Phone">Phone</label>
          <input type="tel" class="form-control" id="ref2Phone" name="ref2Phone">
        </div>
        <div class="form-group">
          <label for="ref2Email">Email</label>
          <input type="email" class="form-control" id="ref2Email" name="ref2Email">
        </div>
      </div>
    </div>
  </div>

  <!-- Additional Information Section -->
  <div class="form-section" role="group" aria-labelledby="additional-info-header">
    <h3 class="section-header" id="additional-info-header">Additional Information</h3>
    
    <div class="form-group">
      <label for="additionalInfo">Additional Comments or Questions</label>
      <textarea class="form-control" id="additionalInfo" name="additionalInfo" rows="4" placeholder="Please share any additional information that would help us understand your needs or situation..."></textarea>
    </div>

    <div class="form-group">
      <label for="hearAbout" class="required">How did you hear about our program?</label>
      <select class="form-control" id="hearAbout" name="hearAbout" required>
        <option value="">Select Option</option>
        <option value="website">Website/Internet Search</option>
        <option value="social-media">Social Media</option>
        <option value="healthcare-provider">Healthcare Provider</option>
        <option value="friend-family">Friend or Family Member</option>
        <option value="other-organization">Other Organization</option>
        <option value="other">Other</option>
      </select>
      <div class="invalid-feedback">Please tell us how you heard about our program.</div>
    </div>

    <!-- EXPANDABLE SECTION: Add new fields below this comment
         To add new fields, copy the structure from existing sections above.
         Examples of fields that can be easily added:
         
         Text input:
         <div class="form-group">
           <label for="newField" class="required">Field Label</label>
           <input type="text" class="form-control" id="newField" name="newField" required>
           <div class="invalid-feedback">Please provide this information.</div>
         </div>
         
         Select dropdown:
         <div class="form-group">
           <label for="newSelect" class="required">Select Label</label>
           <select class="form-control" id="newSelect" name="newSelect" required>
             <option value="">Select Option</option>
             <option value="option1">Option 1</option>
           </select>
           <div class="invalid-feedback">Please select an option.</div>
         </div>
         
         Checkbox group:
         <div class="form-group">
           <label for="newCheckboxes" class="required">Checkbox Label</label>
           <div class="checkbox-group">
             <div class="form-check">
               <input class="form-check-input" type="checkbox" id="option1" name="newCheckboxes" value="option1">
               <label class="form-check-label" for="option1">Option 1</label>
             </div>
           </div>
         </div>
         
         Radio group:
         <div class="form-group">
           <label for="newRadio" class="required">Radio Label</label>
           <div class="radio-group">
             <div class="form-check">
               <input class="form-check-input" type="radio" id="radio1" name="newRadio" value="option1" required>
               <label class="form-check-label" for="radio1">Option 1</label>
             </div>
           </div>
         </div>
         
         Textarea:
         <div class="form-group">
           <label for="newTextarea">Textarea Label</label>
           <textarea class="form-control" id="newTextarea" name="newTextarea" rows="3"></textarea>
         </div>
    -->
  </div>

  <!-- Consent and Agreement Section -->
  <div class="form-section" role="group" aria-labelledby="consent-agreement-header">
    <h3 class="section-header" id="consent-agreement-header">Consent and Agreement</h3>
    
    <div class="form-group">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="consent" name="consent" value="yes" required>
        <label class="form-check-label" for="consent">
          I consent to the collection and use of the information provided in this application for the purpose of evaluating my eligibility for the service animal program. I understand that this information will be kept confidential.
        </label>
        <div class="invalid-feedback">You must provide consent to submit this application.</div>
      </div>
    </div>

    <div class="form-group">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="accuracy" name="accuracy" value="yes" required>
        <label class="form-check-label" for="accuracy">
          I certify that all information provided in this application is true and accurate to the best of my knowledge.
        </label>
        <div class="invalid-feedback">You must certify the accuracy of your information.</div>
      </div>
    </div>

    <div class="form-group">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="contact" name="contact" value="yes" required>
        <label class="form-check-label" for="contact">
          I give permission for program staff to contact me regarding this application and to contact my references and healthcare providers as needed.
        </label>
        <div class="invalid-feedback">You must provide permission for us to contact you and your references.</div>
      </div>
    </div>
  </div>

  <!-- Hidden fields for form processing -->
  <input type="hidden" name="_subject" value="New Prospective Client Application">
  <input type="hidden" name="_next" value="/application-success">
  <input type="hidden" name="_captcha" value="false">

  <!-- Submit Button -->
  <div class="form-group text-center">
    <button type="submit" class="btn btn-primary btn-lg">Submit Application</button>
  </div>
</form>

<!--
FORM EXPANSION GUIDE:
This form is designed to be easily expandable. To add new fields:

1. Choose the appropriate section (Personal Information, Medical Information, etc.)
2. Add your new field using the examples in the expandable section comments above
3. Update the JavaScript validation if needed (assets/js/form-validation.js)
4. Test the form thoroughly after adding new fields

The form uses Bootstrap classes and custom CSS for styling. All fields follow
the same pattern for consistency and accessibility.

For complex field types or custom validation, refer to the existing examples
in the form or consult the form-validation.js file.
-->

## What Happens Next?

After you submit your application:

1. **Confirmation**: You'll receive a confirmation email within 24 hours
2. **Review Process**: Our team will carefully review your application (typically 1-2 weeks)
3. **Follow-up**: We may contact you for additional information or clarification
4. **Assessment**: If you're a potential match, we'll schedule a more detailed assessment
5. **Matching**: We'll work to match you with an appropriate service animal based on your specific needs

## Questions?

If you have questions about the application process or our program, please don't hesitate to [contact us](/contact).

---

*Please note: Due to the specialized nature of our program and limited number of animals placed each year (1-2 annually), there may be a waiting period. We appreciate your patience and will keep you informed throughout the process.*