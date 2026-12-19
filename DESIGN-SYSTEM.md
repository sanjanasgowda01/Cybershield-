CyberShield Design System

The CyberShield design system defines the visual appearance and reusable interface elements of the application. It maintains consistency across all pages and provides a clean, modern, and user-friendly experience. The design system is based on the existing styles in `app/globals.css`.

1. Colors

CyberShield uses a combination of navy blue, cyan, and white to create a professional appearance that represents security, trust, and reliability. The primary color is navy blue (#0b1d32), which is mainly used for branding, headers, and footers. Cyan (#19bfd0) is used as the secondary color for call-to-action buttons, gradients, and highlights. Blue (#1682d4) is used as an accent color for interactive elements and additional emphasis.

The background uses a light pale shade (#f4f8fa) and white (#ffffff) to maintain a clean interface. The main text color is dark ink (#12283f), while muted gray-blue (#6e7e8d) is used for supporting text and descriptions. Red (#c54c57) represents errors, green (#15845b) indicates successful actions, and orange (#c77b22) is used for warning messages. Light gray (#e5ebef) is used for borders and separators.

 2. Typography

CyberShield uses Manrope and DM Sans font families to maintain readability and a modern appearance. Manrope is used for headings with font weights between 700 and 800. Main headings generally range from 34px to 61px depending on the page layout.

DM Sans is used for body content, buttons, labels, and other interface elements. The normal body text size is approximately 15px, while smaller descriptions range from 10px to 13px. Buttons use a 12px bold font to make actions clear and noticeable. Small text, such as captions, helper messages, labels, and breadcrumbs, uses font sizes between 8px and 11px. System sans-serif fonts are used as fallbacks.

 3. Reusable UI Components

The application uses reusable UI components to maintain a consistent design throughout the platform.

The navigation bar and footer provide common navigation across the application. The navigation bar contains the CyberShield brand logo and page links, while the footer includes useful links and an educational safety disclaimer.

Buttons and links are designed with different styles, including primary cyan gradient buttons, dark navy buttons, and white bordered secondary buttons. These components include hover and disabled states to improve interaction.

Cards are used to display features, safety guides, incident information, recommendations, privacy settings, action plans, and vulnerability details. They share a consistent white background, light borders, and spacing.

Assessment components include question cards, answer choices, progress bars, and previous and next navigation buttons. The recovery checklist contains seven checkable tasks with progress indicators and a reset option to help users track their recovery activities.

Forms include input fields, visible labels, validation messages, and error feedback. Loading indicators and empty states are also provided to improve the user experience.

Account and chat components support account management, action-plan editing, task lists, chat messages, input fields, and status indicators.
 4. Layout and Responsiveness


The application follows a responsive layout with a maximum content width of approximately 1,160px. Desktop screens use multiple columns wherever necessary to organize information clearly. On smaller screens below 680px, multi-column layouts are converted into single-column layouts to ensure proper display.

Consistent spacing, padding, and alignment are maintained across different sections. Buttons, cards, and input fields are designed to remain accessible and easy to use on mobile devices.

5. Interaction and Accessibility

CyberShield uses smooth and short hover transitions to provide feedback when users interact with interface elements. Buttons and form controls include clear visual states, and keyboard navigation is supported through visible focus indicators.

The application maintains readable text and sufficient color contrast to improve accessibility. It also respects the `prefers-reduced-motion` setting by reducing unnecessary animations and smooth scrolling.

Conclusion

The CyberShield design system provides a consistent visual structure for the application. By combining a professional color palette, readable typography, reusable UI components, and responsive layouts, it creates a modern and accessible platform focused on cybersecurity awareness and account recovery.