# Restaurant Page

A responsive restaurant menu ordering application built with vanilla JavaScript, HTML, and CSS.

## Features

- **Dynamic Menu Categories**: Slidable categories fetched from API
- **Interactive Quantity Controls**: +/- buttons to adjust dish quantities
- **Real-time Cart Updates**: Cart counter updates instantly
- **Customizations Display**: Shows "Customizations available" for dishes with addons
- **Responsive Design**: Mobile-first approach, works on all screen sizes
- **Clean Architecture**: Maintainable and reusable code with state management

## Technologies Used

- HTML5
- CSS3 (Responsive Grid Layout)
- Vanilla JavaScript (ES6+)
- Fetch API for data retrieval

## Project Structure

\\\
restaurant-page/
 index.html       # Main HTML file
 style.css        # Styling and responsive design
 script.js        # Application logic
 package.json     # Project metadata
 .gitignore       # Git ignore rules
 README.md        # This file
\\\

## Setup & Installation

1. Clone the repository:
   \\\ash
   git clone <your-repo-url>
   cd restaurant-page
   \\\

2. Run a local server (choose one):
   - **Python 3**:
     \\\ash
     python -m http.server 8000
     \\\
   - **Python 2**:
     \\\ash
     python -m SimpleHTTPServer 8000
     \\\
   - **Node.js** (with http-server):
     \\\ash
     npx http-server
     \\\

3. Open your browser and navigate to \http://localhost:8000\

## Usage

1. Browse different menu categories by clicking on the category tabs
2. Use the +/- buttons to adjust the quantity of each dish
3. View the total number of items in the cart in the header
4. The cart counter updates automatically as you modify quantities

## API Reference

The application fetches menu data from:
\\\
https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details
\\\

## Deployment

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command to empty (no build needed)
3. Set publish directory to \./\
4. Deploy!

### Deploy to Heroku (with a simple server)

1. Create a \Procfile\:
   \\\
   web: python -m http.server \
   \\\

2. Deploy to Heroku:
   \\\ash
   git push heroku main
   \\\

## Code Standards

- **State Management**: Central state object for cart data
- **Error Handling**: Try-catch blocks for API calls
- **HTML Escaping**: Protection against XSS attacks
- **Semantic HTML**: Proper use of HTML5 elements
- **CSS Organization**: Mobile-first responsive design
- **DRY Principle**: Reusable functions and components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

MIT License

## Author

Created as part of a coding challenge.
