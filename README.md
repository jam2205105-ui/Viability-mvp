# Phoenix Viability App

## Overview
The Phoenix Viability App is a web application designed to analyze economic, salary, demand, and hiring data based on specific CIP (Classification of Instructional Programs) and SOC (Standard Occupational Classification) codes. The application aims to provide a comprehensive viability study for the Greater Phoenix Area, helping stakeholders make informed decisions based on data-driven insights.

## Project Structure
The project is organized into the following main directories:

- **backend**: Contains the server-side code, including controllers, services, models, and database configurations.
- **frontend**: Contains the client-side code, including React components, pages, and services for API interactions.
- **data**: Contains scripts for data ingestion, processing notebooks, and schemas for data structure.
- **scripts**: Contains utility scripts for database seeding and deployment.
- **docker-compose.yml**: Configuration for running the application using Docker.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- TypeScript
- Python (for data ingestion scripts)
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd phoenix-viability-app
   ```

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

4. Set up environment variables:
   - Copy the `.env.example` files in both `backend` and `frontend` directories to `.env` and fill in the required values.

### Running the Application

- To start the backend server:
  ```
  cd backend
  npm run start
  ```

- To start the frontend application:
  ```
  cd frontend
  npm run start
  ```

- Optionally, you can use Docker to run the application:
  ```
  docker-compose up
  ```

## Features
- Analyze economic data based on CIP and SOC codes.
- Visualize data through interactive charts and maps.
- Filter data based on user-defined criteria.
- Access to labor market trends and hiring patterns in the Greater Phoenix Area.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.