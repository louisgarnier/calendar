# Dual Outlook Calendar Viewer

A read-only web application that displays two separate Outlook calendars overlapped in a single view, with independent authentication for each account.

## Features

- ✅ Dual account authentication (separate sign-in for each Outlook account)
- ✅ Merged calendar view with color coding
- ✅ Week, Month, and Day views
- ✅ Real-time calendar data fetching
- ✅ Read-only access (no calendar modifications)
- ✅ Client-side only (no backend server required)

## Prerequisites

1. Access to both Outlook/Microsoft 365 accounts
2. An Azure account (free tier is sufficient)
3. Node.js and npm installed

## Setup Instructions

### Step 1: Azure App Registration

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** → **App registrations**
3. Click **"New registration"**
4. Fill in the details:
   - **Name**: "Dual Calendar Viewer" (or your preferred name)
   - **Supported account types**: Select "Accounts in any organizational directory and personal Microsoft accounts"
   - **Redirect URI**: Select "Single-page application (SPA)" and enter `http://localhost:3000`
5. Click **Register**

### Step 2: Configure API Permissions

1. In your app registration, go to **API permissions**
2. Click **"Add a permission"**
3. Select **Microsoft Graph**
4. Choose **Delegated permissions**
5. Search for and add:
   - `Calendars.Read` (read user calendars)
   - `User.Read` (read basic user profile)
6. Click **"Add permissions"**

### Step 3: Configure Application

1. Copy your **Application (client) ID** from the Azure Portal Overview page
2. Open `src/config/authConfig.js`
3. Replace `YOUR_CLIENT_ID_HERE` with your actual Client ID

```javascript
export const msalConfig = {
  auth: {
    clientId: "your-actual-client-id-here", // Replace this
    // ... rest of config
  }
};
```

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

1. Open the application in your browser
2. Click **"Sign In"** for Account 1 → Authenticate with your first Outlook account
3. Click **"Sign In"** for Account 2 → Authenticate with your second Outlook account
4. View the merged calendar with color-coded events:
   - **Blue** = Account 1 events
   - **Green** = Account 2 events
5. Navigate dates using Previous/Next buttons or switch between Month/Week/Day views

## Security

- ✅ Only requests read-only calendar permissions
- ✅ Uses Microsoft's official OAuth 2.0 authentication
- ✅ Tokens stored only in browser memory (sessionStorage)
- ✅ No data persistence
- ✅ No backend server (all client-side)
- ✅ Each account authenticates independently

## Troubleshooting

### Authentication Issues

- **"Sign in failed"**: Check Azure app registration configuration and verify redirect URI matches exactly (`http://localhost:3000`)
- **"Permissions denied"**: Ensure `Calendars.Read` permission is added in Azure Portal

### Calendar Fetching Issues

- **"No events showing"**: Check that accounts have calendar events in the selected date range
- **"Only one calendar showing"**: Verify both accounts are authenticated (check authentication status panel)

### Token Expiration

- Access tokens expire after ~1 hour
- The app will automatically request new tokens when needed
- If authentication fails, sign in again

## Development

### Project Structure

```
Calendar/
├── src/
│   ├── components/
│   │   ├── AuthPanel.jsx      # Authentication UI for both accounts
│   │   └── CalendarView.jsx   # Calendar display component
│   ├── config/
│   │   └── authConfig.js      # Azure AD configuration
│   ├── utils/
│   │   ├── authManager.js     # Authentication logic
│   │   ├── calendarFetcher.js # Microsoft Graph API calls
│   │   └── calendarMerger.js  # Event merging logic
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # Application entry point
│   └── index.css              # Global styles
├── package.json
└── README.md
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## Deployment

### Option 1: Netlify/Vercel

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update Azure redirect URI to match your hosted URL (e.g., `https://your-app.netlify.app`)

### Option 2: GitHub Pages

1. Follow GitHub Pages deployment guide
2. Update Azure redirect URI to match your GitHub Pages URL

## Resources

- [Microsoft Graph API Documentation](https://learn.microsoft.com/en-us/graph/api/calendar-list-events)
- [MSAL.js Documentation](https://learn.microsoft.com/en-us/azure/active-directory/develop/msal-overview)
- [Azure Portal](https://portal.azure.com)
- [Microsoft Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer)

## License

This project is provided as-is for personal use.

