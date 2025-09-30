# Requirements Document

## Introduction

This project involves creating a Jekyll website for a nonprofit organization that places trained service animals (specifically Spanish Water Dogs and Poodles) with people who have spinal cord injuries, cerebral palsy, Multiple Sclerosis, and similar neurological movement disorders. The organization focuses on serving clients in NYC with hypoallergenic dogs, placing 1-2 animals every ~2 years at no cost to clients.

## Requirements

### Requirement 1

**User Story:** As a website visitor, I want to learn about the nonprofit's mission and approach, so that I can understand how they differ from other service animal organizations.

#### Acceptance Criteria

1. WHEN a visitor navigates to the about page THEN the system SHALL display information about the nonprofit's focus on hypoallergenic dogs for NYC clients
2. WHEN a visitor reads the about page THEN the system SHALL explain the founder's personal experience with SCI and their "patient zero" approach with Dudley
3. WHEN a visitor views the about page THEN the system SHALL describe the unique breeding and training program involving college students
4. WHEN a visitor accesses the about page THEN the system SHALL highlight that services are provided at no cost to clients

### Requirement 2

**User Story:** As a potential client with a spinal cord injury or neurological disorder, I want to submit my information through a comprehensive form, so that I can be considered for a trained service animal.

#### Acceptance Criteria

1. WHEN a prospective client visits the "Prospective Clients" page THEN the system SHALL display a detailed application form
2. WHEN a prospective client completes the form THEN the system SHALL collect comprehensive information about their condition, living situation, and needs
3. WHEN a prospective client submits the form THEN the system SHALL provide confirmation of successful submission
4. WHEN the form is submitted THEN the system SHALL be ready for the nonprofit to add additional fields as needed

### Requirement 3

**User Story:** As a website visitor, I want to contact the organization directly, so that I can ask questions or provide feedback.

#### Acceptance Criteria

1. WHEN a visitor navigates to the contact page THEN the system SHALL display a contact form
2. WHEN a visitor submits the contact form THEN the system SHALL send the message to dog@cmejo.com
3. WHEN a visitor views the contact page THEN the system SHALL display alternative contact methods if available
4. WHEN the contact form is submitted THEN the system SHALL provide confirmation to the user

### Requirement 4

**User Story:** As someone interested in service animals, I want to read educational content about service animals, so that I can learn important facts and information.

#### Acceptance Criteria

1. WHEN a visitor navigates to the blog page THEN the system SHALL display a list of blog posts
2. WHEN a visitor accesses the blog THEN the system SHALL show three educational posts about service animal facts
3. WHEN a visitor clicks on a blog post THEN the system SHALL display the full article content
4. WHEN viewing blog posts THEN the system SHALL present information in an engaging and informative manner

### Requirement 5

**User Story:** As a website visitor, I want to understand the organization's privacy practices and terms of use, so that I know how my information will be handled.

#### Acceptance Criteria

1. WHEN a visitor navigates to the privacy page THEN the system SHALL display the organization's privacy policy
2. WHEN a visitor accesses the terms page THEN the system SHALL show the terms of service
3. WHEN viewing these pages THEN the system SHALL present legally appropriate language for a nonprofit organization
4. WHEN forms are submitted THEN the system SHALL comply with stated privacy practices

### Requirement 6

**User Story:** As the nonprofit administrator, I want a professional-looking website built on the Beautiful Jekyll theme, so that the organization appears credible and trustworthy.

#### Acceptance Criteria

1. WHEN the website is deployed THEN the system SHALL use the Beautiful Jekyll theme from https://github.com/daattali/beautiful-jekyll
2. WHEN visitors access any page THEN the system SHALL display consistent, professional styling
3. WHEN the site loads THEN the system SHALL be responsive and work well on mobile devices
4. WHEN navigating the site THEN the system SHALL provide clear menu structure and easy navigation

### Requirement 7

**User Story:** As the nonprofit administrator, I want all necessary pages and functionality in place, so that I can launch the website and start accepting applications.

#### Acceptance Criteria

1. WHEN the website is complete THEN the system SHALL include all required pages: home, about, contact, privacy, terms, blog, and prospective clients
2. WHEN forms are implemented THEN the system SHALL be functional and ready for immediate use
3. WHEN the site is deployed THEN the system SHALL include sample content that can be easily customized
4. WHEN reviewing the implementation THEN the system SHALL be ready for the nonprofit to add additional fields to the prospective clients form as needed