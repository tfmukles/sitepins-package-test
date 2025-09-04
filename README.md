# Sitepins App

A Node.js project with TypeScript and Nodemon for development.

## Features

- 🚀 **Node.js** - JavaScript runtime
- 📝 **TypeScript** - Type-safe JavaScript
- 🔄 **Nodemon** - Auto-restart on file changes
- 🛠️ **ts-node** - TypeScript execution without compilation

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled JavaScript
- `npm run clean` - Remove build artifacts

## Project Structure

```
├── src/
│   └── index.ts          # Main entry point
├── dist/                 # Compiled JavaScript (generated)
├── package.json          # Project configuration
├── tsconfig.json         # TypeScript configuration
├── nodemon.json          # Nodemon configuration
└── README.md            # This file
```

## Development

The development server will automatically restart when you make changes to files in the `src/` directory.

Press `Ctrl+C` to stop the development server.

## Building for Production

```bash
npm run build
```

This will compile your TypeScript code to JavaScript in the `dist/` directory.
