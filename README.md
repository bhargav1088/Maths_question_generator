# Primary School Maths Question Paper Generator

A React-based web application that generates custom math worksheets for primary school students. This application creates questions on various math topics including addition, subtraction, multiplication, division, LCM, and HCF.

## Features

- **Customizable Questions**: Choose the number of questions to generate
- **Multiple Topics**: Support for addition, subtraction, multiplication, division, LCM, and HCF
- **Mixed Question Paper**: Option to generate questions from all topics mixed together
- **Clean UI**: Simple and user-friendly interface
- **Client-side Generation**: All question generation happens in the browser - no backend required
- **GitHub Pages Ready**: Easy to deploy on GitHub Pages

## Topics Supported

1. **Addition**: Simple addition problems with numbers up to 50
2. **Subtraction**: Subtraction problems with positive results
3. **Multiplication**: Times tables up to 12×12
4. **Division**: Division problems with whole number results
5. **LCM**: Least Common Multiple problems
6. **HCF**: Highest Common Factor problems

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Building for Production

To create a production build:

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Deployment on GitHub Pages

1. Build the project:
   ```bash
   npm run build
   ```

2. Commit and push the built files to your GitHub repository

3. Enable GitHub Pages in your repository settings:
   - Go to Settings → Pages
   - Select source: "Deploy from a branch"
   - Choose branch: "gh-pages" (or main if you want to deploy from main)
   - Select folder: "/ (root)"

4. Your app will be available at `https://your-username.github.io/repository-name`

## Usage

1. Enter the number of questions you want to generate
2. Select a topic from the dropdown menu
3. Check the "Mixed Question Paper" box if you want questions from all topics
4. Click "Generate Questions" to create your worksheet
5. Each question shows the problem and the correct answer

## File Structure

```
maths-question-generator/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Application styles
│   ├── index.js        # React entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Technologies Used

- React 18
- CSS3 with modern styling
- JavaScript ES6+

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.
