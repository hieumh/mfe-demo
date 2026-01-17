# Micro Frontend Demo

A modern Micro Frontend (MFE) architecture implementation using React, Vite, and Module Federation. This project demonstrates how to build scalable applications by splitting them into independent, deployable micro-frontends.

## 📋 Project Structure

```
mfe-demo/
├── shell/          # Host application (shell/container)
├── dashboard/      # Remote micro-frontend #1
├── profile/        # Remote micro-frontend #2
└── README.md
```

## 🏗️ Architecture Overview

### Shell (Host Application)

- **Port**: 5173
- **Purpose**: Main application that hosts and orchestrates micro-frontends
- **URL**: http://localhost:5173

### Dashboard (Remote #1)

- **Port**: 5002 (preview)
- **Purpose**: Dashboard micro-frontend exposed as a remote
- **Exposes**: `./App` component
- **URL**: http://localhost:5002

### Profile (Remote #2)

- **Port**: 5003 (preview)
- **Purpose**: Profile micro-frontend
- **Exposes**: `./App` component
- **URL**: http://localhost:5003

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm (v9+)

### Installation

Install dependencies for all projects:

```bash
# Shell
cd shell
npm install

# Dashboard
cd ../dashboard
npm install

# Profile
cd ../profile
npm install
```

### Running the Projects

#### Development Mode

**Option 1: Run all projects in separate terminals**

```bash
# Terminal 1 - Dashboard (build & serve)
cd dashboard
npm run build
npm run preview

# Terminal 2 - Profile (build & serve)
cd profile
npm run build
npm run preview

# Terminal 3 - Shell (host app)
cd shell
npm run dev
```

**Option 2: Run only shell in dev mode**

```bash
cd shell
npm run dev
```

Then access http://localhost:5173 to view the application.

#### Production Build

```bash
# Build each project
cd shell && npm run build
cd ../dashboard && npm run build
cd ../profile && npm run build
```

## 📦 Technologies Used

### Core

- **React** 19.2.0
- **React DOM** 19.2.0
- **TypeScript** 5.9.3
- **Vite** 5.4.0

### State Management & Forms

- **Redux** 5.0.1
- **React Redux** 9.2.0
- **Redux Saga** 1.4.2

### Data Fetching

- **React Query** (@tanstack/react-query) 5.90.12

### Forms

- **React Hook Form** 7.69.0

### Module Federation

- **@originjs/vite-plugin-federation** 1.4.1

### Development & Linting

- **ESLint** 9.39.1 (with Airbnb configuration)
- **Prettier** 3.7.4
- **TypeScript ESLint** 8.46.4
- **@vitejs/plugin-react** 5.1.1

## 📝 ESLint & Code Style

All projects follow the **Airbnb coding style** with the following configuration:

- Single quotes
- No semicolons
- TypeScript support
- React best practices
- Import sorting

Run linting:

```bash
cd [project-name]
npm run lint
```

## 🔧 Vite Configuration

### Shell (Host) - vite.config.ts

Configures remote loading from Dashboard:

```typescript
federation({
  remotes: {
    dashboard: "http://localhost:5002/assets/remoteEntry.js",
  },
  shared: ["react", "react-dom"],
});
```

### Dashboard & Profile (Remotes) - vite.config.ts

Exposes components for consumption:

```typescript
federation({
  name: "dashboard",
  filename: "remoteEntry.js",
  exposes: {
    "./App": "./src/bootstrap.tsx",
  },
  shared: ["react", "react-dom"],
});
```

## 📚 Project Details

### Shell

- **Main Entry**: `src/main.tsx`
- **Bootstrap**: `src/bootstrap.tsx`
- **Remote Consumer**: Loads Dashboard component dynamically
- **Includes**: React Query, Redux Saga, React Hook Form

### Dashboard

- **Main Entry**: `src/main.tsx`
- **Bootstrap**: `src/bootstrap.tsx` (exports `mount` function)
- **Remote Entry**: Exposed at `/assets/remoteEntry.js` after build
- **Public Port**: 5002

### Profile

- **Main Entry**: `src/main.tsx`
- **Bootstrap**: `src/bootstrap.tsx` (exports `mount` function)
- **Remote Entry**: Exposed at `/assets/remoteEntry.js` after build
- **Public Port**: 5003

## 🔗 Linking Remotes

To link a new remote in the shell application:

1. Build the remote project
2. Update `shell/vite.config.ts` remotes config:

```typescript
federation({
  remotes: {
    dashboard: "http://localhost:5002/assets/remoteEntry.js",
    profile: "http://localhost:5003/assets/remoteEntry.js",
  },
  shared: ["react", "react-dom"],
});
```

3. Create a component in `shell/src/remotes/` to load it
4. Import the remote in your shell application

## 🧪 Testing

Currently no test setup configured. Consider adding:

- Jest
- React Testing Library
- Vitest

## 🚨 Troubleshooting

### remoteEntry.js 404 Error

**Solution**: Ensure the remote project is built and being served:

```bash
cd dashboard
npm run build
npm run preview
```

### Port Already in Use

**Solution**: Either kill the process using the port or change the port in vite.config.ts:

```typescript
server: {
  port: 5001  // Change port here
},
preview: {
  port: 5001  // And here
}
```

### Module Federation Issues

Ensure:

- Both host and remote use the same version of `react` and `react-dom`
- The remote is properly built before accessing it
- The `remoteEntry.js` path is correct in host configuration

## 📖 Resources

- [Vite Documentation](https://vite.dev)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React Documentation](https://react.dev)
- [Redux Documentation](https://redux.js.org)
- [React Query Documentation](https://tanstack.com/query/latest)
- [React Hook Form Documentation](https://react-hook-form.com)

## 📄 License

MIT

## 👨‍💻 Contributing

Feel free to open issues and submit pull requests to improve this project.
