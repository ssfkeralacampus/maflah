// ============================================
// CONFIGURATION - REPLACE WITH YOUR VALUES
// ============================================

// Replace with your Google Sheet ID (found in the sheet URL)
// Example: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
const SHEET_ID = 'YOUR_SHEET_ID_HERE';

// Replace with your sheet name (tab name at the bottom of your Google Sheet)
const SHEET_NAME = 'YOUR_SHEET_NAME_HERE';

// ============================================
// MAIN FUNCTION - DO NOT MODIFY
// ============================================

function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get the spreadsheet and sheet
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    // If sheet doesn't exist, create it
    if (!sheet) {
      const newSheet = spreadsheet.insertSheet(SHEET_NAME);
      // Add headers
      newSheet.appendRow(['Timestamp', 'Name', 'Phone Number', 'Place']);
    }
    
    const targetSheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    // If this is the first entry, add headers
    if (targetSheet.getLastRow() === 0) {
      targetSheet.appendRow(['Timestamp', 'Name', 'Phone Number', 'Place']);
    }
    
    // Get current timestamp
    const timestamp = new Date();
    
    // Append the data to the sheet
    targetSheet.appendRow([
      timestamp,
      data.name,
      data.phone,
      data.place
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Registration successful!'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function to verify the script works
function testScript() {
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    Logger.log('Sheet not found. Creating new sheet...');
    const newSheet = spreadsheet.insertSheet(SHEET_NAME);
    newSheet.appendRow(['Timestamp', 'Name', 'Phone Number', 'Place']);
    Logger.log('Sheet created successfully!');
  } else {
    Logger.log('Sheet found: ' + sheet.getName());
    Logger.log('Last row: ' + sheet.getLastRow());
  }
}

// Function to allow GET requests (for testing)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Maflah Quiz Registration API is running!'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
