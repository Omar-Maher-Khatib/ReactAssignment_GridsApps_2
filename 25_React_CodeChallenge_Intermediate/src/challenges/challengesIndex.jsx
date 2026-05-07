import Challenge01 from './Challenge01';
import Challenge02 from './Challenge02';
import Challenge03 from './Challenge03';
import Challenge04 from './Challenge04';
import Challenge05 from './Challenge05';
import Challenge06 from './Challenge06';
import Challenge07 from './Challenge07';
import Challenge08 from './Challenge08';
import Challenge09 from './Challenge09';
import Challenge10 from './Challenge10';
import Challenge11 from './Challenge11';
import Challenge12 from './Challenge12';
import Challenge13 from './Challenge13';
import Challenge14 from './Challenge14';
import Challenge15 from './Challenge15';
import Challenge16 from './Challenge16';
import Challenge17 from './Challenge17';
import Challenge18 from './Challenge18';
import Challenge19 from './Challenge19';
import Challenge20 from './Challenge20';
import Challenge21 from './Challenge21';
import Challenge22 from './Challenge22';
import Challenge23 from './Challenge23';
import Challenge24 from './Challenge24';
import Challenge25 from './Challenge25';

export const challenges = [
  { id: 1, title: 'Derived State: Total Price', question: 'Calculate total directly from item price and quantity without storing total in state.', Component: Challenge01 },
  { id: 2, title: 'Controlled vs Uncontrolled', question: 'Build one controlled input and one uncontrolled input using useRef.', Component: Challenge02 },
  { id: 3, title: 'Debounced Search', question: 'Run search only after 400ms pause in typing with useEffect timeout cleanup.', Component: Challenge03 },
  { id: 4, title: 'Infinite Counter with Step', question: 'Counter with configurable integer step and validation.', Component: Challenge04 },
  { id: 5, title: 'Reusable Button Component', question: 'Create AppButton supporting primary and outline variants with disabled state.', Component: Challenge05 },
  { id: 6, title: 'Accordion FAQ', question: 'Only one item can be open and clicking open item should close it.', Component: Challenge06 },
  { id: 7, title: 'Multi-step Form', question: 'Three-step form with validation before moving to next step.', Component: Challenge07 },
  { id: 8, title: 'Form with Dynamic Fields', question: 'Add and remove skill inputs with stable id for each item.', Component: Challenge08 },
  { id: 9, title: 'Password Strength Meter', question: 'Show weak, medium, strong using simple rules length, number, symbol.', Component: Challenge09 },
  { id: 10, title: 'Toast Notifications', question: 'Display toasts that auto-hide after 3 seconds and allow multiple.', Component: Challenge10 },
  { id: 11, title: 'Copy to Clipboard', question: 'Copy text with Clipboard API and show temporary copied feedback.', Component: Challenge11 },
  { id: 12, title: 'Dark and Light Theme', question: 'Toggle theme class on body and persist in localStorage.', Component: Challenge12 },
  { id: 13, title: 'useEffect Dependencies Trap', question: 'Fetch data only when userId changes and avoid fetch on every render.', Component: Challenge13 },
  { id: 14, title: 'Fetch with AbortController', question: 'Cancel previous request when query changes quickly.', Component: Challenge14 },
  { id: 15, title: 'Skeleton Loader', question: 'Show skeleton placeholders while loading then display content.', Component: Challenge15 },
  { id: 16, title: 'Sort Filter Search Combined', question: 'Apply filter then search then sort in one pipeline.', Component: Challenge16 },
  { id: 17, title: 'Keyboard Shortcuts', question: 'Open search input when user presses Ctrl+K with clean event listener.', Component: Challenge17 },
  { id: 18, title: 'Editable Profile Optimistic UI', question: 'Update UI immediately and roll back if fake request fails.', Component: Challenge18 },
  { id: 19, title: 'Pagination URL Sync', question: 'Keep current page in query string and survive refresh.', Component: Challenge19 },
  { id: 20, title: 'Custom Hook useToggle', question: 'Build useToggle(initial) returning value, toggle, setOn, setOff and use in two components.', Component: Challenge20 },
  { id: 21, title: 'Portal Modal', question: 'Render modal with createPortal outside root and close by ESC.', Component: Challenge21 },
  { id: 22, title: 'Compound Component Tabs', question: 'Implement Tabs List Panel pattern with shared state via context.', Component: Challenge22 },
  { id: 23, title: 'Memoization with React.memo', question: 'Prevent unnecessary child re-renders using React.memo and stable callback.', Component: Challenge23 },
  { id: 24, title: 'Drag and Drop List', question: 'Reorder list items with native HTML5 drag and drop events.', Component: Challenge24 },
  { id: 25, title: 'File Upload Preview', question: 'Upload image only and preview before submit using object URL.', Component: Challenge25 }
];
