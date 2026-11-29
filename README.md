# Lab 10.4 — DIY Spaces

## A History of DIY/Punk Venues in America

DIY Spaces is a React and TypeScript blog application exploring independent music venues, underground communities, and collective spaces that helped shape American punk culture from the underground up.

## Project Overview

This application demonstrates client-side routing, dynamic routes, shared authentication state, protected routes, and reusable React components. The visual design draws inspiration from independent punk publications and DIY zine culture.

## Features

- Multi-page navigation using React Router
- Dynamic blog posts using URL parameters
- Shared authentication state using React Context
- Custom authentication hook
- Protected administration dashboard
- Conditional navigation based on authentication state
- Simulated login and logout functionality
- Responsive CSS Grid and Flexbox layouts
- Custom typography, color palette, and favicon
- Fallback pages for invalid routes and articles

## Technologies Used

- React
- TypeScript
- React Router
- Vite
- HTML5
- CSS3
- Oxlint
- Git and GitHub

## Installation and Setup

Install project dependencies:

`npm install`

Start the development server:

`npm run dev`

Generate a production build:

`npm run build`

Run linting:

`npm run lint`

## Authentication

Authentication is simulated using React Context and useState. Unauthenticated users attempting to access the administration dashboard are redirected to the login page.

Authentication state resets when the browser is refreshed. This implementation is intended to demonstrate React routing and state management rather than production-level authentication or security.

## Testing

The application was tested for navigation, dynamic routing, protected routes, login and logout functionality, invalid routes, and responsive layouts.

- Production build: Passed
- Linting errors: 0
- Known warning: Fast Refresh component export warning in AuthContext.tsx

## Documentation & Resources

### React and TypeScript

- [React with TypeScript](https://react.dev/learn/typescript)
- [React useState](https://react.dev/reference/react/useState)
- [React Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [React Rendering Lists](https://react.dev/learn/rendering-lists)

### Context and Authentication

- [React createContext](https://react.dev/reference/react/createContext)
- [React useContext](https://react.dev/reference/react/useContext)
- [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)
- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)

### React Router

- [React Router: Declarative Routing](https://reactrouter.com/start/declarative/routing)
- [BrowserRouter](https://reactrouter.com/api/declarative-routers/BrowserRouter)
- [NavLink](https://reactrouter.com/api/components/NavLink)
- [useParams](https://reactrouter.com/api/hooks/useParams)
- [useNavigate](https://reactrouter.com/api/hooks/useNavigate)
- [Navigate](https://reactrouter.com/api/components/Navigate)

### Styling and Development

- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [CSS Media Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries)
- [Vite Documentation](https://vite.dev/guide/)