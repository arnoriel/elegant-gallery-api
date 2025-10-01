# Elegant Gallery API

## Overview
Elegant Gallery API is a backend service for the Elegant Gallery project, built using Node.js and Express.js. This API provides the core functionality for managing and serving gallery-related data, designed to be lightweight and efficient.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Scripts](#scripts)
- [Dependencies](#dependencies)
- [Development Dependencies](#development-dependencies)
- [License](#license)

## Prerequisites
Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 14.x or higher recommended)
- [npm](https://www.npmjs.com/) (included with Node.js)

## Installation
1. Clone the repository to your local machine:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## Running the Application
To start the application, use one of the following commands:

- **Production mode**:
  ```bash
  npm start
  ```
  This runs the application using `node app.js`.

- **Development mode**:
  ```bash
  npm run dev
  ```
  This runs the application with `nodemon`, which automatically restarts the server on file changes.

The API will be available at `http://localhost:3000` (or the port specified in your configuration).

## Scripts
The following scripts are available in the `package.json`:
- `npm start`: Runs the application in production mode.
- `npm run dev`: Runs the application in development mode with `nodemon`.
- `npm test`: Currently not implemented (displays an error message).

## Dependencies
- **express**: ^4.18.2 - A fast, unopinionated, minimalist web framework for Node.js.

## Development Dependencies
- **nodemon**: ^3.1.4 - A tool that automatically restarts the server during development when file changes are detected.

## License
This project is licensed under the ISC License. See the [LICENSE](LICENSE) file for details.