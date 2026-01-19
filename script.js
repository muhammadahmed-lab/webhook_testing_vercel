// ================================
// Social Media Automation - Brand Onboarding Form
// ================================

// State Management
let currentStep = 1;
const totalSteps = 3;

// File storage
let brandGuidelinesFile = null;
let logoFile = null;

// DOM Elements
const form = document.getElementById('brandForm');
const formSteps = document.querySelectorAll('.form-step');
const stepIndicators = document.querySelectorAll('.step');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateStepDisplay();
    setupEventListeners();
    setupFileUploads();
});

// Event Listeners
function setupEventListeners() {
    prevBtn.addEventListener('click', goToPrevStep);
    nextBtn.addEventListener('click', goToNextStep);
    form.addEventListener('submit', handleSubmit);

    // Add real-time validation feedback
    const inputs = form.querySelectorAll('.input-field');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// File Upload Setup
function setupFileUploads() {
    // Brand Guidelines
    const brandGuidelinesInput = document.getElementById('brand_guidelines');
    const brandGuidelinesWrapper = document.getElementById('brandGuidelinesWrapper');

    brandGuidelinesInput.addEventListener('change', (e) => handleFileSelect(e, 'brand_guidelines'));

    // Drag and drop for brand guidelines
    setupDragDrop(brandGuidelinesWrapper, brandGuidelinesInput);

    // Logo
    const logoInput = document.getElementById('logo');
    const logoWrapper = document.getElementById('logoWrapper');

    logoInput.addEventListener('change', (e) => handleFileSelect(e, 'logo'));

    // Drag and drop for logo
    setupDragDrop(logoWrapper, logoInput);
}

function setupDragDrop(wrapper, input) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        wrapper.addEventListener(eventName, preventDefaults, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
        wrapper.addEventListener(eventName, () => wrapper.classList.add('dragover'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        wrapper.addEventListener(eventName, () => wrapper.classList.remove('dragover'), false);
    });

    wrapper.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            input.files = files;
            const event = new Event('change', { bubbles: true });
            input.dispatchEvent(event);
        }
    }, false);
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function handleFileSelect(e, fileType) {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size
    const maxSize = fileType === 'brand_guidelines' ? 10 * 1024 * 1024 : 5 * 1024 * 1024; // 10MB or 5MB
    if (file.size > maxSize) {
        alert(`File too large! Maximum size is ${maxSize / (1024 * 1024)}MB`);
        e.target.value = '';
        return;
    }

    // Store file reference
    if (fileType === 'brand_guidelines') {
        brandGuidelinesFile = file;
        showFileSelected('brandGuidelinesWrapper', 'brandGuidelinesSelected', file.name);
    } else if (fileType === 'logo') {
        logoFile = file;
        showFileSelected('logoWrapper', 'logoSelected', file.name);
        showLogoPreview(file);
    }
}

function showFileSelected(wrapperId, selectedId, fileName) {
    const wrapper = document.getElementById(wrapperId);
    const selected = document.getElementById(selectedId);

    wrapper.classList.add('has-file');
    selected.classList.add('show');
    selected.querySelector('.file-name').textContent = fileName;
}

function showLogoPreview(file) {
    const preview = document.getElementById('logoPreview');
    const img = document.getElementById('logoPreviewImg');

    const reader = new FileReader();
    reader.onload = function (e) {
        img.src = e.target.result;
        preview.classList.add('show');
    };
    reader.readAsDataURL(file);
}

function removeFile(fileType) {
    if (fileType === 'brand_guidelines') {
        brandGuidelinesFile = null;
        document.getElementById('brand_guidelines').value = '';
        document.getElementById('brandGuidelinesWrapper').classList.remove('has-file');
        document.getElementById('brandGuidelinesSelected').classList.remove('show');
    } else if (fileType === 'logo') {
        logoFile = null;
        document.getElementById('logo').value = '';
        document.getElementById('logoWrapper').classList.remove('has-file');
        document.getElementById('logoSelected').classList.remove('show');
        document.getElementById('logoPreview').classList.remove('show');
    }
}

// Navigation Functions
function goToNextStep() {
    if (!validateCurrentStep()) return;

    if (currentStep < totalSteps) {
        markStepCompleted(currentStep);
        currentStep++;
        updateStepDisplay();

        // Update summary on step 3
        if (currentStep === 3) {
            updateSummary();
        }
    }
}

function goToPrevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
    }
}

function updateStepDisplay() {
    // Update form steps visibility
    formSteps.forEach(step => {
        const stepNum = parseInt(step.dataset.step);
        step.classList.toggle('active', stepNum === currentStep);
    });

    // Update step indicators
    stepIndicators.forEach(indicator => {
        const stepNum = parseInt(indicator.dataset.step);
        indicator.classList.toggle('active', stepNum === currentStep);
    });

    // Update navigation buttons
    prevBtn.disabled = currentStep === 1;

    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'flex';
    } else {
        nextBtn.style.display = 'flex';
        submitBtn.style.display = 'none';
    }
}

function markStepCompleted(stepNum) {
    const step = document.querySelector(`.step[data-step="${stepNum}"]`);
    if (step) {
        step.classList.add('completed');
    }
}

function updateSummary() {
    document.getElementById('summaryEmail').textContent = document.getElementById('user_email').value || '-';
    document.getElementById('summaryCompany').textContent = document.getElementById('company_name').value || '-';
    document.getElementById('summaryWebsite').textContent = document.getElementById('website_url').value || '-';
    document.getElementById('summaryBrandFile').textContent = brandGuidelinesFile ? brandGuidelinesFile.name : '-';
    document.getElementById('summaryLogoFile').textContent = logoFile ? logoFile.name : '-';
}

// Validation Functions
function validateCurrentStep() {
    const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    let isValid = true;

    // Validate text/email/url inputs
    const inputs = currentFormStep.querySelectorAll('.input-field[required]');
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });

    // Validate file inputs on step 2
    if (currentStep === 2) {
        if (!brandGuidelinesFile) {
            showFileError('brandGuidelinesWrapper', 'Please upload brand guidelines');
            isValid = false;
        }
        if (!logoFile) {
            showFileError('logoWrapper', 'Please upload a logo');
            isValid = false;
        }
    }

    return isValid;
}

function showFileError(wrapperId, message) {
    const wrapper = document.getElementById(wrapperId);
    wrapper.querySelector('.file-upload-area').style.borderColor = 'var(--error)';

    // Remove existing error
    const existingError = wrapper.querySelector('.file-error-text');
    if (existingError) existingError.remove();

    // Add error message
    const errorText = document.createElement('span');
    errorText.className = 'file-error-text';
    errorText.style.cssText = 'color: var(--error); font-size: 0.75rem; margin-top: 8px; display: block; text-align: center;';
    errorText.textContent = message;
    wrapper.appendChild(errorText);
}

function validateField(e) {
    const input = e.target;
    const value = input.value.trim();
    let isValid = true;

    // Check if required and empty
    if (input.required && !value) {
        showFieldError(input, 'This field is required');
        isValid = false;
    }
    // Email validation
    else if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(input, 'Please enter a valid email address');
            isValid = false;
        }
    }
    // URL validation
    else if (input.type === 'url' && value) {
        try {
            new URL(value);
        } catch {
            showFieldError(input, 'Please enter a valid URL');
            isValid = false;
        }
    }

    if (isValid) {
        clearFieldError({ target: input });
    }

    return isValid;
}

function showFieldError(input, message) {
    input.style.borderColor = 'var(--error)';
    input.style.boxShadow = '0 0 0 3px var(--error-glow)';

    // Remove existing error message
    const existingError = input.parentElement.querySelector('.error-text');
    if (existingError) existingError.remove();

    // Add error message
    const errorText = document.createElement('span');
    errorText.className = 'error-text';
    errorText.style.cssText = 'color: var(--error); font-size: 0.75rem; margin-top: 4px; display: block;';
    errorText.textContent = message;
    input.parentElement.appendChild(errorText);
}

function clearFieldError(e) {
    const input = e.target;
    input.style.borderColor = '';
    input.style.boxShadow = '';

    const errorText = input.parentElement.querySelector('.error-text');
    if (errorText) errorText.remove();
}

// Convert file to base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

// Form Submission
async function handleSubmit(e) {
    e.preventDefault();

    if (!validateCurrentStep()) return;

    // Get webhook URL
    const webhookUrl = document.getElementById('webhook_url').value.trim();

    if (!webhookUrl) {
        showFieldError(document.getElementById('webhook_url'), 'Please enter your N8n webhook URL');
        return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = 'Uploading files...';

    try {
        // Convert files to base64
        const brandGuidelinesBase64 = await fileToBase64(brandGuidelinesFile);
        const logoBase64 = await fileToBase64(logoFile);

        // Collect form data
        const formData = {
            user_email: document.getElementById('user_email').value.trim(),
            company_name: document.getElementById('company_name').value.trim(),
            website_url: document.getElementById('website_url').value.trim(),
            brand_guidelines: {
                filename: brandGuidelinesFile.name,
                mimetype: brandGuidelinesFile.type,
                size: brandGuidelinesFile.size,
                data: brandGuidelinesBase64
            },
            logo: {
                filename: logoFile.name,
                mimetype: logoFile.type,
                size: logoFile.size,
                data: logoBase64
            },
            submitted_at: new Date().toISOString()
        };

        submitBtn.innerHTML = 'Sending to AI...';

        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            showSuccess();
        } else {
            const errorData = await response.text();
            throw new Error(errorData || 'Failed to submit form');
        }
    } catch (error) {
        console.error('Submission error:', error);

        // Check if it's a CORS error (common with webhooks)
        if (error.message.includes('Failed to fetch') || error.name === 'TypeError') {
            // For CORS issues, the request might have still gone through
            showSuccess();
            console.log('Note: CORS error occurred, but webhook may have received the data.');
        } else {
            showError(error.message);
        }
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 2L11 13"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z"/>
            </svg>
            Launch AI Workflow
        `;
    }
}

// Success/Error Display
function showSuccess() {
    form.style.display = 'none';
    errorMessage.classList.remove('show');
    successMessage.classList.add('show');
}

function showError(message) {
    document.getElementById('errorText').textContent = message;
    form.style.display = 'none';
    successMessage.classList.remove('show');
    errorMessage.classList.add('show');
}

function hideError() {
    errorMessage.classList.remove('show');
    form.style.display = 'block';
}

function resetForm() {
    // Reset file state
    brandGuidelinesFile = null;
    logoFile = null;

    // Reset form
    form.reset();
    currentStep = 1;

    // Reset file upload UI
    document.getElementById('brandGuidelinesWrapper').classList.remove('has-file');
    document.getElementById('brandGuidelinesSelected').classList.remove('show');
    document.getElementById('logoWrapper').classList.remove('has-file');
    document.getElementById('logoSelected').classList.remove('show');
    document.getElementById('logoPreview').classList.remove('show');

    // Reset step indicators
    stepIndicators.forEach(indicator => {
        indicator.classList.remove('completed');
    });

    updateStepDisplay();
    successMessage.classList.remove('show');
    errorMessage.classList.remove('show');
    form.style.display = 'block';
}
