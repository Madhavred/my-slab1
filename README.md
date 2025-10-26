# My Translator App

## Overview
My Translator App is a React-based application that allows users to translate text between different languages. It features a user-friendly interface with a loading spinner and an icon for swapping languages.

## Project Structure
```
my-translator-app
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── Spinner.jsx
│   │   └── SwapIcon.jsx
│   ├── constants
│   │   └── languages.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-translator-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the application**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## Usage
- Select the source and target languages from the dropdown menus.
- Enter the text you want to translate in the input field.
- Click the "Translate" button to see the translated text.
- Use the swap icon to quickly switch between source and target languages.

## Technologies Used
- React
- Tailwind CSS
- Vite
- PostCSS

## Contributing
Feel free to submit issues or pull requests if you would like to contribute to the project.

## License
This project is licensed under the MIT License.