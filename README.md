# Responsive Product Catalog

## How to run
Open the catalog folder in VS Code and click Go Live.
Then open http://127.0.0.1:5500/index.html

## Files
- practice-data.csv: supplied input, 24 records
- empty.csv, invalid.csv: synthetic test files
- validation-results.csv: test results
- screenshots/: evidence

## Assumptions
Price is 0 or more (currency not given). Stock is a whole number, 0 or more.
product_id should be unique.

## Workflow
Load CSV -> split into rows -> check values -> show cards in a responsive grid.

## Findings
8 product IDs each appear 3 times. All records are kept and flagged.

## Responsive check
Checked at mobile, tablet and desktop widths.

## Limitations
The CSV reader cannot handle commas inside a value.