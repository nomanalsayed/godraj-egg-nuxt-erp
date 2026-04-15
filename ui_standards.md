# Modal UI Standards

This document outlines the standards for creating and styling modals in this project.

## General Principles

- **Consistency:** Modals across the application should have a consistent look and feel.
- **User Feedback:** Modals should provide clear feedback to the user, especially for asynchronous operations like saving data.

## Standard Modal Implementation

The standard modal implementation can be found in the following files:
- `pages/houses/index.vue`
- `pages/units/index.vue`

### Key Features

- **Styling:** Modals should use the styling defined in `pages/standards.vue` for the "Add New Week" modal. This includes a wider layout, a header with a title and close button, a grid-based form, and consistent styling for input fields and buttons.
- **Loading State:** When a user clicks a button that triggers an asynchronous operation (e.g., "Save"), the button should be disabled and show a loading indicator.
- **Success State:** Upon successful completion of the operation, the modal should display a success message with an icon. The form and action buttons should be hidden during this state.
- **Reset State:** The modal should reset to its initial state when it is closed and reopened.

### Example Code

For a detailed example, please refer to the implementation in `pages/houses/index.vue` or `pages/units/index.vue`.
