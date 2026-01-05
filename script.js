// Global state to store form data
let formData = {
    event: '',
    package: '',
    description: '',
    images: [],
    categories: {},
    facilities: {},
    descriptions: {}
};

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupImageUpload();
});

// Initialize form event listeners
function initializeForm() {
    // Event type selection
    const eventRadios = document.querySelectorAll('input[name="event"]');
    eventRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            formData.event = this.value;
        });
    });

    // Package selection
    const packageRadios = document.querySelectorAll('input[name="package"]');
    packageRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            formData.package = this.value;
        });
    });

    // Description textarea
    const descriptionTextarea = document.getElementById('description');
    if (descriptionTextarea) {
        descriptionTextarea.addEventListener('input', function() {
            formData.description = this.value;
        });
    }

    // Category checkboxes
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            formData.categories[this.value] = this.checked;
        });
    });
}

// Setup image upload functionality
function setupImageUpload() {
    const imageInput = document.getElementById('images');
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            handleImageUpload(e.target.files);
        });
    }
}

// Handle image upload and preview
function handleImageUpload(files) {
    const previewContainer = document.getElementById('imagePreview');

    Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onload = function(e) {
                const imageData = {
                    name: file.name,
                    size: file.size,
                    url: e.target.result
                };

                formData.images.push(imageData);

                const previewItem = document.createElement('div');
                previewItem.className = 'image-preview-item';
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="${file.name}">
                    <button class="remove-image" onclick="removeImage(${formData.images.length - 1})">&times;</button>
                `;

                previewContainer.appendChild(previewItem);
            };

            reader.readAsDataURL(file);
        }
    });
}

// Remove image from preview
function removeImage(index) {
    formData.images.splice(index, 1);
    const previewContainer = document.getElementById('imagePreview');
    previewContainer.innerHTML = '';

    formData.images.forEach((img, idx) => {
        const previewItem = document.createElement('div');
        previewItem.className = 'image-preview-item';
        previewItem.innerHTML = `
            <img src="${img.url}" alt="${img.name}">
            <button class="remove-image" onclick="removeImage(${idx})">&times;</button>
        `;
        previewContainer.appendChild(previewItem);
    });
}

// Navigate to next step
function nextStep(stepNumber) {
    // Validate current step before proceeding
    const currentStep = document.querySelector('.step-container.active');
    const currentStepNumber = parseInt(currentStep.id.replace('step', ''));

    if (!validateStep(currentStepNumber)) {
        return;
    }

    // Hide current step
    currentStep.classList.remove('active');

    // Show next step
    const nextStepElement = document.getElementById('step' + stepNumber);
    nextStepElement.classList.add('active');

    // Update progress bar
    updateProgressBar(stepNumber);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigate to previous step
function prevStep(stepNumber) {
    const currentStep = document.querySelector('.step-container.active');
    currentStep.classList.remove('active');

    const prevStepElement = document.getElementById('step' + stepNumber);
    prevStepElement.classList.add('active');

    updateProgressBar(stepNumber);

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update progress bar
function updateProgressBar(stepNumber) {
    const allSteps = document.querySelectorAll('.progress-step');

    allSteps.forEach((step, index) => {
        const stepNum = index + 1;

        if (stepNum < stepNumber) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (stepNum === stepNumber) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
}

// Validate current step
function validateStep(stepNumber) {
    switch(stepNumber) {
        case 1:
            const eventSelected = document.querySelector('input[name="event"]:checked');
            if (!eventSelected) {
                alert('Please select an event type');
                return false;
            }
            return true;

        case 2:
            const packageSelected = document.querySelector('input[name="package"]:checked');
            if (!packageSelected) {
                alert('Please select a package');
                return false;
            }
            return true;

        case 3:
            // Description and images are optional
            return true;

        case 4:
            // Facilities are optional
            return true;

        default:
            return true;
    }
}

// Toggle category section
function toggleCategory(categoryType) {
    const section = document.getElementById('facility_' + categoryType);
    if (section.classList.contains('active')) {
        section.classList.remove('active');
    } else {
        section.classList.add('active');
    }
}

// Toggle description section for a facility
function toggleDescription(facilityId) {
    const section = document.getElementById('desc_' + facilityId);
    if (section.classList.contains('active')) {
        section.classList.remove('active');
    } else {
        section.classList.add('active');
    }
}

// Add description to a facility
function addDescription(facilityId) {
    const input = document.getElementById('input_' + facilityId);
    const value = input.value.trim();

    if (value === '') {
        alert('Please enter a description');
        return;
    }

    const list = document.getElementById('list_' + facilityId);

    const item = document.createElement('div');
    item.className = 'description-item';
    item.innerHTML = value;

    list.appendChild(item);

    // Store in formData
    if (!formData.descriptions[facilityId]) {
        formData.descriptions[facilityId] = [];
    }
    formData.descriptions[facilityId].push(value);

    input.value = '';
}

// Submit form and show summary
function submitForm() {
    // Collect all form data
    collectFormData();

    // Show summary modal
    showSummary();
}

// Collect all form data
function collectFormData() {
    // Event type
    const eventRadio = document.querySelector('input[name="event"]:checked');
    formData.event = eventRadio ? eventRadio.value : '';

    // Package
    const packageRadio = document.querySelector('input[name="package"]:checked');
    formData.package = packageRadio ? packageRadio.value : '';

    // Description
    const descriptionTextarea = document.getElementById('description');
    formData.description = descriptionTextarea ? descriptionTextarea.value : '';

    // Categories
    formData.categories = {};
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    categoryCheckboxes.forEach(checkbox => {
        formData.categories[checkbox.value] = true;
    });

    // Facilities
    formData.facilities = {};
    const allFacilityInputs = document.querySelectorAll('input[type="checkbox"][name^="facility_"]:checked');
    allFacilityInputs.forEach(input => {
        const category = input.name.replace('facility_', '');
        if (!formData.facilities[category]) {
            formData.facilities[category] = [];
        }
        formData.facilities[category].push({
            value: input.value,
            label: input.parentElement.textContent.trim()
        });
    });
}

// Show summary modal
function showSummary() {
    const modal = document.getElementById('summaryModal');
    const summaryContent = document.getElementById('summaryContent');

    let html = '';

    // Event Type
    if (formData.event) {
        html += `
            <div class="summary-section">
                <h3>Event Type</h3>
                <div class="summary-item">
                    <strong>${capitalizeFirstLetter(formData.event)}</strong>
                </div>
            </div>
        `;
    }

    // Package
    if (formData.package) {
        html += `
            <div class="summary-section">
                <h3>Package</h3>
                <div class="summary-item">
                    <strong>${capitalizeFirstLetter(formData.package)}</strong> Package
                </div>
            </div>
        `;
    }

    // Description
    if (formData.description) {
        html += `
            <div class="summary-section">
                <h3>Event Description</h3>
                <div class="summary-item">
                    ${formData.description}
                </div>
            </div>
        `;
    }

    // Images
    if (formData.images.length > 0) {
        html += `
            <div class="summary-section">
                <h3>Uploaded Images</h3>
                <div class="summary-item">
                    ${formData.images.length} image(s) uploaded
                </div>
            </div>
        `;
    }

    // Facilities
    const facilitiesHtml = generateFacilitiesSummary();
    if (facilitiesHtml) {
        html += facilitiesHtml;
    }

    // Descriptions
    const descriptionsHtml = generateDescriptionsSummary();
    if (descriptionsHtml) {
        html += descriptionsHtml;
    }

    summaryContent.innerHTML = html || '<p>No data collected yet.</p>';
    modal.classList.add('active');
}

// Generate facilities summary HTML
function generateFacilitiesSummary() {
    let html = '';

    for (const [category, facilities] of Object.entries(formData.facilities)) {
        if (facilities.length > 0) {
            html += `
                <div class="summary-section">
                    <h3>${getCategoryName(category)}</h3>
                    <ul class="summary-list">
                        ${facilities.map(f => `<li>${f.label}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
    }

    return html;
}

// Generate descriptions summary HTML
function generateDescriptionsSummary() {
    let html = '';

    for (const [facilityId, descriptions] of Object.entries(formData.descriptions)) {
        if (descriptions.length > 0) {
            const facilityName = getFacilityName(facilityId);
            html += `
                <div class="summary-section">
                    <h3>${facilityName} - Details</h3>
                    <ul class="summary-list">
                        ${descriptions.map(d => `<li>${d}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
    }

    return html;
}

// Get category name from value
function getCategoryName(value) {
    const categoryNames = {
        'outdoor': 'Outdoor Facilities',
        'indoor': 'Indoor Facilities',
        'power': 'Power & Utilities',
        'furniture': 'Furniture & Setup',
        'sound': 'Sound, Light & Tech',
        'decoration': 'Decoration & Theme Ready',
        'maintenance': 'Maintenance & Management',
        'guest': 'Guest Facilities',
        'catering': 'Catering & Kitchen Zone',
        'parking': 'Parking & Entry',
        'premium': 'Extra Premium Add-ons',
        'admin': 'Administrative & Booking',
        'amenities': 'Amenities'
    };

    return categoryNames[value] || value;
}

// Get facility name from ID
function getFacilityName(facilityId) {
    const parts = facilityId.split('_');
    return parts.map(p => capitalizeFirstLetter(p)).join(' ');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('summaryModal');
    modal.classList.remove('active');
}

// Confirm and submit
function confirmSubmit() {
    // Here you would typically send data to a server
    console.log('Form Data:', formData);

    // Show success message
    alert('Form submitted successfully!\n\nCheck the console for form data.');

    // Close modal
    closeModal();

    // Optionally reset form or redirect
    // resetForm();
}

// Reset form
function resetForm() {
    document.getElementById('eventForm').reset();
    formData = {
        event: '',
        package: '',
        description: '',
        images: [],
        categories: {},
        facilities: {},
        descriptions: {}
    };

    // Clear image preview
    const previewContainer = document.getElementById('imagePreview');
    if (previewContainer) {
        previewContainer.innerHTML = '';
    }

    // Clear all description lists
    const descriptionLists = document.querySelectorAll('.description-list');
    descriptionLists.forEach(list => {
        list.innerHTML = '';
    });

    // Go back to step 1
    const allSteps = document.querySelectorAll('.step-container');
    allSteps.forEach(step => step.classList.remove('active'));
    document.getElementById('step1').classList.add('active');

    updateProgressBar(1);
}

// Utility function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('summaryModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Handle escape key to close modal
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Auto-save form data to localStorage (optional feature)
function autoSaveFormData() {
    try {
        localStorage.setItem('eventFormData', JSON.stringify(formData));
    } catch (e) {
        console.error('Error saving form data:', e);
    }
}

// Load saved form data from localStorage (optional feature)
function loadSavedFormData() {
    try {
        const savedData = localStorage.getItem('eventFormData');
        if (savedData) {
            formData = JSON.parse(savedData);
            // Restore form state based on savedData
            console.log('Loaded saved form data:', formData);
        }
    } catch (e) {
        console.error('Error loading form data:', e);
    }
}

// Call autoSave periodically (every 30 seconds)
setInterval(autoSaveFormData, 30000);

// Export form data as JSON
function exportFormData() {
    const dataStr = JSON.stringify(formData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'event-form-data.json';
    link.click();
    URL.revokeObjectURL(url);
}

// Print summary
function printSummary() {
    window.print();
}
