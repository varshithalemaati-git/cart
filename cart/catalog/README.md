# Cart Demo

## Tools
VS Code, Live Server, HTML, CSS, JavaScript

## How to run
Open this folder in VS Code, click Go Live and open index.html.

## Files
practice-data.csv is the supplied input. empty.csv and invalid.csv are synthetic test files.
The cart is the output.

## Steps
Started from the Task 1 catalog. Added a cart, Add and Remove buttons,
plus and minus controls, a stock limit and a subtotal.

## Assumptions
Stock is the quantity limit. Price is 0 or more (currency not given).
Product IDs repeat, so the cart tracks each row separately.

## Limitations
The cart empties on refresh. The CSV reader cannot handle commas inside a value.