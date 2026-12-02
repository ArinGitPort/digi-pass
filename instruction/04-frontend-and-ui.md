# Frontend and User Interface

## 10. Frontend Development Standards

Use functional React components and hooks.

Separate page-level components, feature-specific components, and reusable shared components.

Keep App.tsx focused on application composition rather than application business logic.

Use feature directories to group related functionality.

Keep API calls inside dedicated API modules and query hooks.

Do not place repeated Axios requests directly inside UI components.

Use TanStack Query for server state, including:

- Data fetching
- Caching
- Mutations
- Query invalidation
- Loading states
- Request error states

Use meaningful and consistent query keys.

Use local React state for component-specific interface behavior.

Use React Context when appropriate for genuinely shared client-side state.

Do not introduce Redux or another state management library without a demonstrated requirement.

Use Ant Design Form for form management and validation.

Do not duplicate form state unnecessarily.

Use useEffect only when synchronization with an external system or side effect is required.

Avoid unnecessary memoization.

Use stable and meaningful identifiers as React list keys.

Avoid array indexes as keys for dynamic lists.

Provide appropriate loading, empty, error, success, and unauthorized states.

Use protected routes and permission-aware navigation for interface behavior.

All actual authorization must remain enforced by the backend.

Do not store sensitive credentials, private API keys, or confidential configuration inside frontend source code or Vite environment variables.

## 11. UI and Design Standards

Ant Design must be the primary UI component library throughout the application.

Use native Ant Design components whenever an appropriate component exists.

Do not introduce competing component libraries or CSS frameworks without explicit approval.

Avoid:

- Material UI
- Bootstrap
- Shadcn UI
- Other unnecessary UI frameworks

Use Tailwind CSS utilities for application layout, spacing, and scoped styling around Ant Design components.

Use Ant Design ConfigProvider and centralized design tokens for consistent:

- Primary colors
- Typography
- Spacing
- Borders
- Border radius
- Component sizes
- Status colors
- Background colors

Use Ant Design Icons consistently.

Use the shared circular plus button for page-level creation actions such as New request. Give it a tooltip and an accessible name. Keep a visible text label for inline actions such as Add item.

### Typography

- Use the self-hosted Inter variable font throughout the frontend, with Segoe UI, Arial, and sans-serif as fallbacks.
- Define the font stack once in the Tailwind `--font-sans` token. Reference it in Ant Design's `ConfigProvider` theme so controls, overlays, and application text share the same font.
- Use regular weight for body text, medium for action labels, and semibold for headings and status labels as appropriate.
- Use the shared typography scale for record lists and activity cards. Card titles are 14px, record text is 13px, metadata is 12px, and captions are 11px.
- Use 12px medium text for compact approval buttons and 12px semibold text for approval ribbons. Keep the native Ant Design Button and Badge.Ribbon components.

### Component Styling

Use minimal, scoped custom CSS or CSS Modules when native Ant Design components and design tokens cannot satisfy a legitimate requirement.

Do not override undocumented internal Ant Design selectors unnecessarily.

### Application Layout

The application should use a professional enterprise dashboard layout containing:

- Collapsible sidebar navigation.
- Application header.
- Breadcrumb navigation.
- Clear page titles.
- Consistent content spacing.
- Permission-aware navigation.
- User account controls.
- Appropriate responsive behavior.

Keep the sidebar collapsible on desktop. Below the desktop breakpoint, use an Ant Design Drawer that closes when a destination is selected, leaving the full page width available for content.

Use the shared search and filter bar for request and approval lists. Give both controls accessible labels and stack them on phones.

### Recommended Ant Design Components

Use the following components where appropriate:

- Layout, Sider, and Header for the application shell.
- Menu for navigation.
- Breadcrumb for page hierarchy.
- Typography for text hierarchy.
- Table for record listings.
- Form for data entry.
- Input and Select for search and filtering.
- DatePicker for date selection.
- Card and Statistic for meaningful dashboard metrics.
- Tag and Badge for status indicators.
- Steps and Timeline for approval progress.
- Descriptions for record details.
- Drawer for contextual record inspection.
- Modal for confirmation and important actions.
- Alert for important information.
- Skeleton and Spin for loading states.
- Empty for unavailable records.
- Result for error and unauthorized pages.
- Tooltip for contextual assistance.
- Space, Flex, Row, and Col for layout and alignment.
- Upload when attachment functionality is approved.

Use the Ant Design application context for message, notification, and modal feedback where appropriate.

### Visual Design

Maintain a restrained and consistent enterprise visual style.

Use dark slate for headings, muted slate for helper text, and teal for primary actions and informational emphasis. Keep destructive actions and validation errors red.

Follow the [UI Wording and Consistency guide](14-ui-wording-and-consistency.md) for shared status labels, color meanings, date formats, and accessibility.

Ticket ribbons use white labels on deeper status colors for readable contrast.

For long forms in a modal, keep the header and action footer visible while the form body scrolls. Stack form columns on small screens.

Use the shared Ant Design theme for modal headers, with the primary teal background (`#176b87`) and a white title and close icon.

Prioritize:

- Readability
- Accessibility
- Information hierarchy
- Consistent spacing
- Efficient task completion
- Clear status indicators
- Predictable interactions
- Consistent table layouts
- Consistent form layouts
- Consistent button placement

Avoid:

- Gradients
- Glassmorphism
- Excessive rounded corners
- Decorative animations
- Oversized headings
- Excessive shadows
- Decorative illustrations
- Unnecessary dashboard cards
- Excessive custom styling
- Inconsistent component appearance
- Decorative elements without functional value

Design primarily for desktop enterprise workstations while maintaining reasonable responsiveness on tablets and smaller screens.

Do not invent official company logos, branding colors, or visual identity.

Use approved organizational branding when provided.

### Accessibility

Provide:

- Descriptive form labels.
- Accessible button names.
- Keyboard-accessible interactions.
- Visible focus indicators.
- Appropriate text contrast.
- Meaningful validation messages.
- Status indicators that do not rely solely on color.
