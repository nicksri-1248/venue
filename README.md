# Event Service Selection System

A comprehensive, modern web application for selecting event services and facilities. This project provides a step-by-step form for users to configure their event requirements including venue facilities, packages, and detailed descriptions.

## Features

### Multi-Step Form
- **Step 1**: Event Type Selection (Marriage, Birthday, Conference, Reception)
- **Step 2**: Package Selection (Standard, Premium, Royal)
- **Step 3**: Event Details (Description & Image Upload)
- **Step 4**: Facility Categories (13 comprehensive categories)

### Key Functionality
- **Progressive Form**: Clean step-by-step interface with visual progress tracking
- **Image Upload**: Drag-and-drop file upload with image preview
- **Dynamic Facilities**: Expandable facility categories with sub-options
- **Custom Descriptions**: Add detailed descriptions for specific outdoor facilities
- **Form Validation**: Ensures required fields are completed before proceeding
- **Summary Modal**: Review all selections before final submission
- **Auto-Save**: Automatically saves form progress to localStorage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations

## Facility Categories

The system includes 13 comprehensive facility categories:

1. **Outdoor Facilities** (18 options with custom descriptions)
   - Garden/Lawn, Stage area, Tents, Fountains, Parking, etc.

2. **Indoor Facilities** (19 options)
   - Banquet Hall, AC, Changing rooms, VIP Lounge, etc.

3. **Power & Utilities** (14 options)
   - Generators, Inverters, Lighting, Water supply, etc.

4. **Furniture & Setup** (16 options)
   - Chairs, Tables, Mandap, Stage furniture, etc.

5. **Sound, Light & Tech** (11 options)
   - Sound system, LED screen, CCTV, Wi-Fi, etc.

6. **Decoration & Theme Ready** (10 options)
   - Decor hooks, Backdrop, Arch, LED lights, etc.

7. **Maintenance & Management** (12 options)
   - Cleaning staff, Security, Manager, Electrician, etc.

8. **Guest Facilities** (12 options)
   - Washrooms, Water points, First aid, Wheelchair access, etc.

9. **Catering & Kitchen Zone** (11 options)
   - Kitchen area, Gas connection, Cold storage, etc.

10. **Parking & Entry** (8 options)
    - Separate entries, Covered parking, Valet service, etc.

11. **Extra Premium Add-ons** (12 options)
    - Rooms, Swimming pool, Game zone, Spa, etc.

12. **Administrative & Booking** (7 options)
    - Online booking, Payment gateway, Invoicing, etc.

13. **Amenities** (20 options)
    - Wi-Fi, AC, Elevator, Medical room, ATM, etc.

## File Structure

```
venue/
├── index.html       # Main HTML structure
├── styles.css       # CSS styling and responsive design
├── script.js        # JavaScript functionality
├── v1.html          # Original version
└── README.md        # This file
```

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No server or build process required

2. **Navigate Through Steps**
   - Select your event type
   - Choose a package
   - Add event description and images (optional)
   - Select facility categories and options
   - Review your selections in the summary modal
   - Confirm and submit

3. **Adding Custom Descriptions**
   - In Step 4, check any outdoor facility option
   - Click the "+" button to add custom descriptions
   - Multiple descriptions can be added for each facility

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup with modern form elements
- **CSS3**: Custom properties, flexbox, grid, animations
- **Vanilla JavaScript**: No frameworks required

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Key Features in Code

**HTML**
- Semantic structure with clear sections
- Accessible form elements
- Modal for summary display

**CSS**
- CSS Custom Properties for theming
- Flexbox and Grid for layouts
- Smooth animations and transitions
- Fully responsive design
- Modern gradient backgrounds

**JavaScript**
- Form state management
- Step validation
- Dynamic content rendering
- LocalStorage integration
- Image preview functionality
- Summary generation

## Customization

### Changing Colors
Edit the CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --success-color: #10b981;
    /* etc. */
}
```

### Adding New Facilities
1. Add the facility option in `index.html` under the appropriate category
2. No JavaScript changes needed for simple checkboxes
3. For facilities with descriptions, follow the outdoor facility pattern

### Modifying Validation
Edit the `validateStep()` function in `script.js` to add custom validation rules.

## Data Handling

The form collects data in the following structure:

```javascript
{
    event: "marriage",
    package: "premium",
    description: "Event description...",
    images: [...],
    categories: {...},
    facilities: {...},
    descriptions: {...}
}
```

### Submitting to Server
To integrate with a backend, modify the `confirmSubmit()` function in `script.js`:

```javascript
function confirmSubmit() {
    fetch('/api/submit-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        alert('Form submitted successfully!');
        closeModal();
    })
    .catch(error => {
        alert('Error submitting form: ' + error.message);
    });
}
```

## Features Highlights

✅ **User-Friendly**: Intuitive multi-step interface
✅ **Comprehensive**: 13 facility categories with 150+ options
✅ **Modern Design**: Beautiful UI with gradients and animations
✅ **Responsive**: Works on all device sizes
✅ **Validation**: Built-in form validation
✅ **Preview**: Image upload with preview
✅ **Summary**: Review before submission
✅ **Auto-Save**: Progress saved automatically
✅ **Accessible**: Keyboard navigation support
✅ **No Dependencies**: Pure HTML, CSS, and JavaScript

## Future Enhancements

Potential features to add:
- Date and time picker for event scheduling
- Capacity calculator based on selected facilities
- Price estimation based on selections
- PDF export of summary
- Email notification system
- Multi-language support
- Advanced filtering and search
- Integration with booking systems

## License

This project is open source and available for modification and use.

## Support

For issues or questions, please refer to the code comments or modify as needed for your specific requirements.

---

**Version**: 2.0
**Last Updated**: January 2026
**Created by**: Claude Code
