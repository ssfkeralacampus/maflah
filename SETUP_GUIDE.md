# Maflah Rabeeu Quiz - Setup Guide

This guide will help you set up the registration form to automatically save responses to Google Sheets.

---

## 📋 Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "Maflah Quiz Registrations"
4. Rename the first sheet tab (bottom left) to whatever you want (e.g., "Responses" or "Registrations")
5. Copy the **Sheet ID** from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit`
   - Copy the long string between `/d/` and `/edit`

---

## 📝 Step 2: Set Up Google Apps Script

1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any default code in the editor
3. Copy all the code from `Code.gs` file and paste it
4. **Replace the placeholders** at the top:
   ```javascript
   const SHEET_ID = 'YOUR_SHEET_ID_HERE';  // Paste your Sheet ID
   const SHEET_NAME = 'YOUR_SHEET_NAME_HERE';  // Enter your sheet tab name (e.g., "Responses")
   ```

---

## 🚀 Step 3: Deploy the Apps Script

1. Click the **Deploy** button (top right) → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Configure the deployment:
   - **Description**: "Maflah Quiz Registration Form"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. **Authorize** the script:
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to [project name] (unsafe)"
   - Click "Allow"
7. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```

---

## 🔧 Step 4: Update the HTML Form

1. Open `index.html`
2. Find line ~192 and replace the placeholder:
   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
   Paste your Web App URL from Step 3.

3. Also replace the WhatsApp link (line ~195):
   ```javascript
   const WHATSAPP_LINK = 'https://chat.whatsapp.com/YOUR_GROUP_INVITE_CODE';
   ```

---

## ✅ Step 5: Test Your Form

1. Open `index.html` in a browser (or deploy to Vercel)
2. Fill out the form with test data
3. Submit the form
4. Check your Google Sheet - you should see a new row with:
   - Timestamp
   - Name
   - Phone Number

---

## 🌐 Step 6: Deploy to Vercel (Optional)

If you want to host the form online:

1. Commit your changes:
   ```bash
   git add .
   git commit -m "Add Google Sheets integration"
   git push origin main
   ```

2. Deploy to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy!

---

## 🔍 Troubleshooting

### Form submits but data doesn't appear in Google Sheet

1. Check if you deployed the Apps Script as "Anyone" can access
2. Verify the SHEET_ID and SHEET_NAME are correct in `Code.gs`
3. Check if the Web App URL in `index.html` is correct
4. Try running the `testScript()` function in Apps Script to verify connection

### Getting authorization errors

1. Make sure you clicked "Allow" when authorizing the script
2. The script must be deployed with "Execute as: Me"
3. Access must be set to "Anyone"

### Data format issues

The sheet will automatically create these columns:
- **Timestamp**: Automatically added when form is submitted
- **Name**: From the name field
- **Phone Number**: From the phone field

---

## 📊 Viewing Your Data

Your Google Sheet will automatically populate with registrations:

| Timestamp | Name | Phone Number |
|-----------|------|--------------|
| 2026-09-01 10:30:45 | John Doe | 1234567890 |
| 2026-09-01 11:15:22 | Jane Smith | 0987654321 |

You can:
- Sort and filter registrations
- Export to Excel or PDF
- Create charts and analytics
- Share with your team

---

## 🎉 You're All Set!

Your registration form is now fully functional and will automatically save all responses to Google Sheets!

**Need Help?** Check the comments in `Code.gs` and `index.html` for more details.
