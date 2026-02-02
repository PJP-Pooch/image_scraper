
# PDP Image Scraper

A Next.js application to scrape product images using Firecrawl and export them to Google Sheets.

## Features

- **Pooch & Mutt Scraper**: Extracts main product images from PDPs.
- **Bulk Scraping**: Accepts multiple URLs.
- **Export to CSV**: Download results immediately.
- **Export to Google Sheets**: Append results to a Google Sheet.

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open Browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Usage

1.  **Firecrawl API Key**: Enter your key in the sidebar.
2.  **URLs**: Paste a list of product URLs (one per line).
3.  **Scrape**: Click "Start Scraping".
4.  **Export**:
    - Click "Download CSV" for a local file.
    - Paste your **Service Account JSON** content into the sidebar text area to enable "Export to Sheets".
    - Optionally provide a `Spreadsheet ID` to append to an existing sheet, otherwise a new one is created.

## Google Sheets Auth (IMPORTANT)
To use the Sheets export, you must create a **Service Account**, NOT an OAuth Client ID.
1.  Go to [Google Cloud Console](https://console.cloud.google.com/).
2.  Select your project (`affable-visitor-454014-h0`).
3.  Go to the **"IAM & Admin" > "Service Accounts"**.
4.  Click **"Create Service Account"**, give it a name (e.g., `sheets-writer`), and click "Create".
5.  Click on the newly created Service Account email.
6.  Go to the **"Keys"** tab -> **"Add Key"** -> **"Create new key"** -> JSON.
7.  A file (like `project-id-12345.json`) will download. **Open this file and paste its contents into the sidebar.**
8.  **Wait! Share your spreadsheet:** If you're using an existing sheet, you MUST share it with the service account email (found inside the JSON file, `client_email`) just like sharing with a regular user.
