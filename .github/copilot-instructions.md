# FinanceBot - Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a modern finance chatbot application with:

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **APIs**: Finnhub API for stock market data

## Coding Standards

### TypeScript

- Use TypeScript for all React components
- Define proper interfaces for props and state
- Avoid using `any` type - use `unknown` or proper types instead
- Use functional components with hooks

### React Best Practices

- Use React hooks (useState, useEffect, useContext, etc.)
- Create reusable components
- Follow component composition patterns
- Implement proper error handling

### Styling

- Use Tailwind CSS utility classes
- Follow the existing color scheme (blue-600, cyan-500 gradients)
- Maintain responsive design (mobile-first)
- Use custom CSS classes defined in index.css

### API Integration

- Use Axios for HTTP requests
- Implement proper error handling with try-catch
- Use JWT tokens for authenticated requests
- Store tokens in localStorage

### Backend

- Follow RESTful API conventions
- Use Express middleware for authentication
- Implement proper error responses
- Use async/await for database operations

## Voice Features

- Speech-to-Text uses Web Speech API
- Text-to-Speech uses SpeechSynthesis API
- Support for multiple Indian languages (hi-IN, ta-IN, te-IN, bn-IN, mr-IN)

## Multi-language Support

Languages: English, Hindi, Tamil, Telugu, Bengali, Marathi

- Store user's preferred language in database
- Provide language-specific responses in chat
- Use Unicode for Indian language text
