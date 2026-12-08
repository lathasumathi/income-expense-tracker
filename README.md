# Income & Expense Tracker

A modern, responsive personal finance dashboard built with HTML5, CSS3, and Vanilla JavaScript. Track your income and expenses, view summary statistics, filter transactions, and persist data in browser localStorage.

## Features

- **Add Transactions**: Enter description, amount, type (income/expense), category, and date
- **Summary Cards**: View Total Income, Total Expenses, and Current Balance at a glance
- **Transaction History**: See all transactions in a table with color-coded types (green for income, red for expense)
- **Delete Transactions**: Remove individual transactions with confirmation
- **Form Validation**: Ensures all required fields are filled and amount is positive
- **Empty State**: Friendly message when no transactions exist
- **Local Storage**: Data persists in the browser; transactions restored after page refresh
- **Filter Transactions**: Filter by All, Income, or Expense
- **Dark/Light Mode**: Toggle between themes with preference saved in localStorage
- **Export to CSV**: Download your transaction data as a CSV file
- **Responsive Design**: Works on mobile phones, tablets, and desktops with collapsible sidebar

## Technologies Used

- HTML5 (semantic elements)
- CSS3 (CSS variables, Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6+)
- Font Awesome (icons)
- Google Fonts (Poppins)

## Project Folder Structure

```
milestone1/
├── index.html      # Main HTML structure
├── style.css       # All styles (green & white theme, responsive)
├── script.js       # All application logic (ES6+)
└── README.md       # Project documentation
```

## How to Run the Project in VS Code

1. **Open the project folder** in VS Code:
   - Launch VS Code
   - Click `File` > `Open Folder`
   - Select the `milestone1` folder

2. **Open index.html** in your browser:
   - Method A: Right-click `index.html` in the Explorer and select "Open with Live Server" (if you have the Live Server extension installed)
   - Method B: Right-click `index.html` and select "Open in Default Browser"
   - Method C: Double-click `index.html` in File Explorer

3. **Start using the app**:
   - Add a transaction using the form
   - Watch summary cards update automatically
   - Filter by Income or Expense
   - Delete transactions as needed
   - Try Dark Mode toggle
   - Export data to CSV

4. **Test persistence**:
   - Add some transactions
   - Refresh the browser page
   - Your transactions should still be there (stored in localStorage)

## Screenshots

*(Add screenshots of your running application here)*

- Dashboard with summary cards
- Add transaction form
- Transaction history table
- Dark mode view
- Mobile responsive view

## AI Assistance Disclosure

This project was created with the assistance of AI (Cline, an AI coding agent). The AI helped generate the HTML, CSS, and JavaScript code structure, but all features were reviewed, tested, and verified to work correctly.

## License

MIT License - feel free to use this for your college project or learning purposes.