# nr-modal-react

An accessible and customizable React Modal component. This component provides an elegant solution for displaying content in a modal window overlaid on your application.

## Prerequisites

Before installing and using this component, make sure you have:

### Development Environment

- **Node.js**
- **npm**

### Recommended Development Tools (optional)

- Any modern code editor with JavaScript/React support
- ESLint and Prettier

### Peer Dependencie

- React 18.0.0 or higher
- React DOM 18.0.0 or higher

## Installation

```bash
npm install nr-modal-react
```

## Features :

- ✅ Accessible - Follows ARIA dialog guidelines
- 🎨 Customizable - Customizable styles
- 🌙 Dark mode - Built-in dark mode support
- 🔄 Easy to use - Intuitive API with custom hook
- 🔒 Scroll lock - Automatically disables page scrolling

## Basic Usage :

```jsx
import { Modal, useModal } from "nr-modal-react";

function App() {
  const { isOpen, open, close } = useModal();

  return (
    <div>
      <button onClick={open} aria-haspopup="dialog" aria-expanded={isOpen}>
        Open Modal
      </button>

      <Modal isOpen={isOpen} onClose={close} title="Modal Title">
        <p>Modal content goes here</p>
        <button onClick={close}>Close</button>
      </Modal>
    </div>
  );
}
```

## useModal Hook :

The useModal hook simplifies modal state management:

```jsx
const { isOpen, open, close } = useModal(initialState);
```

| Parameter    | Type    | Default | Description                              |
| ------------ | ------- | ------- | ---------------------------------------- |
| initialState | boolean | false   | Initial state of the modal (open/closed) |

| Returns | Type     | Description                 |
| ------- | -------- | --------------------------- |
| isOpen  | boolean  | Current modal state         |
| open    | function | Function to open the modal  |
| close   | function | Function to close the modal |

## Modal Component :

```jsx
<Modal
  isOpen={boolean}
  onClose={function}
  title={string}
  customStyles={object}
  closeOnEsc={boolean}
  closeOnOverlayClick={boolean}
  showCloseButton={boolean}
  darkMode={boolean}
>
  {children}
</Modal>
```

| Prop                | Type     | Default  | Description                               |
| ------------------- | -------- | -------- | ----------------------------------------- |
| isOpen              | boolean  | required | Controls modal visibility                 |
| onClose             | function | required | Function called to close the modal        |
| title               | string   | null     | Modal title                               |
| children            | node     | required | Modal content                             |
| customStyles        | object   | {}       | Custom styles for each part of the modal  |
| closeOnEsc          | boolean  | true     | Closes modal when Escape key is pressed   |
| closeOnOverlayClick | boolean  | true     | Closes modal when clicking on the overlay |
| showCloseButton     | boolean  | true     | Shows close button in the header          |
| darkMode            | boolean  | false    | Enables dark mode                         |

## Style Customization

You can customize the modal appearance by passing a customStyles object.

Exemple :

```jsx
const customStyles = {
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  modal: {
    maxWidth: "800px",
    borderRadius: "16px",
  },
  header: {
    backgroundColor: "#f0f0f0",
    borderBottom: "2px solid #ddd",
  },
  title: {
    fontSize: "1.5rem",
    color: "#333",
    margin: 0,
  },
  closeButton: {
    backgroundColor: "#ff5555",
    color: "white",
  },
  body: {
    padding: "1.5rem 1rem",
    fontSize: "1.2rem",
  },
};

<Modal isOpen={isOpen} onClose={close} title="Custom Modal" customStyles={customStyles}>
  <p>Content with custom styles</p>
</Modal>;
```

## Accessibility

This library follows accessbility best practices :

- Proper ARIA attributes (role="dialog", aria-modal="true", aria-labelledby)
- Automatic focus management
- Keyboard navigation with Escape key handling
- Accessibility label for close button

## License

MIT © Nicolas Rundstadler
