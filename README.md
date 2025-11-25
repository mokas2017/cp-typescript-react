# TypeScript React Project

This is a TypeScript React project that demonstrates the use of React components, state management, and TypeScript for type safety.

## Project Structure

```
typescript-react
├── README.md
├── package.json
├── tsconfig.json
├── .gitignore
├── public
│   └── index.html
└── src
    ├── App.css
    ├── App.test.tsx
    ├── App.tsx
    ├── index.css
    ├── index.tsx
    ├── react-app-env.d.ts
    ├── reportWebVitals.ts
    ├── setupTests.ts
    └── components
        ├── Counter.tsx
        └── Greeting.tsx
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd typescript-react
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

## Usage

- The main application component is located in `src/App.tsx`.
- The `Counter` component in `src/components/Counter.tsx` manages a simple counter state.
- The `Greeting` component in `src/components/Greeting.tsx` displays a greeting message based on the provided name.

## Testing

To run tests, use the following command:
```
npm test
```

## Git Initialization

To initialize a Git repository for the project, run the following command in the project root directory:
```
git init
```

## Additional Information

- The project is configured with TypeScript for type safety.
- The `.gitignore` file is set up to exclude unnecessary files from version control.

Feel free to contribute to this project!