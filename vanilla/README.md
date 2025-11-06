# NBA SAR Generator - Vanilla Version

A simplified Self Assessment Report Generator for the National Board of Accreditation (NBA).

## Features

- **Institution Details Form**: Collect basic information about the institution and program
- **Criteria Assessment**: Rate 6 NBA criteria with comments
- **Report Generation**: Generate formatted SAR reports
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

## NBA Criteria

1. Vision, Mission and Program Educational Objectives
2. Program Curriculum and Teaching-Learning Process
3. Course Outcomes and Program Outcomes
4. Students Performance
5. Faculty Information and Contributions
6. Facilities and Technical Support

## Rating System

- **Exceeds (3)**: Outstanding performance
- **Meets (2)**: Satisfactory performance
- **Partially Meets (1)**: Below satisfactory performance
- **Does not Meet (0)**: Unsatisfactory performance

## How to Use

1. Fill in the required institution details (marked with *)
2. Rate each of the 6 NBA criteria
3. Add comments for each criterion
4. Click "Generate Report" to create your SAR
5. Use "Clear Form" to reset all data

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Technology Stack

- React 19.2.0
- Modern CSS with gradients and animations
- Responsive grid layout
- Local state management with useState

## Project Structure

- `src/App.js` - Main application component with all functionality
- `src/App.css` - Styling and responsive design
- `public/` - Static assets and HTML template

This is a simplified version of the NBA SAR Generator, keeping all functionality in a single component for ease of understanding and maintenance.