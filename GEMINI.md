# Project Overview

This is a web application designed to convert speech from a smartphone's microphone into text in real-time. It uses React with TypeScript for the frontend, Vite for tooling, and leverages the Web Speech API for speech recognition. Styling will be handled with Bootstrap, adhering to Material Design principles for a modern user experience.

# Technologies Used

*   **Frontend Framework:** React
*   **Language:** TypeScript
*   **Build Tool/Development Server:** Vite
*   **Speech Recognition:** Web Speech API
*   **Styling:** Bootstrap (with Material Design principles)

# Building and Running the Project

To set up and run this project locally:

1.  **Install Dependencies:**
    Navigate to the project directory and install the necessary npm packages:
    ```bash
    npm install
    ```

2.  **Start the Development Server:**
    Once dependencies are installed, start the Vite development server:
    ```bash
    npm run dev
    ```
    The application will typically be available at `http://localhost:5173` (or another port if 5173 is in use).

3.  **Build for Production:**
    To create a production-ready build:
    ```bash
    npm run build
    ```
    This will generate optimized static assets in the `dist` directory.

# Development Conventions

*   **Code Style:** Adhere to standard React and TypeScript best practices.
*   **Component Structure:** Components should be functional and follow a clear, maintainable structure.
*   **State Management:** React's built-in state management (useState, useContext) will be preferred for local component state.
*   **Accessibility:** Ensure the application is accessible to users with disabilities.
*   **Responsiveness:** The UI should be responsive and work well across various device sizes, especially mobile.