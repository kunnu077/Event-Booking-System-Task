# Google Maps Setup (Optional)

The Event Booking System works perfectly **without** a Google Maps API key. By default, it shows a button to open the location in Google Maps.

## Current Behavior (No API Key Required)

- ✅ App works without any API key
- ✅ Shows "Open in Google Maps" button
- ✅ Clicking opens Google Maps in a new tab with the event location

## Enable Embedded Maps (Optional)

If you want to show an embedded map directly on the event details page:

### Step 1: Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps Embed API
   - Maps JavaScript API (optional, for advanced features)
4. Go to "Credentials" → "Create Credentials" → "API Key"
5. Copy your API key

### Step 2: Add API Key to Frontend

1. Navigate to `frontend` folder
2. Create or edit `.env` file:
```env
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

3. Restart the frontend server:
```bash
npm run dev
```

### Step 3: Restrict API Key (Recommended for Production)

For security, restrict your API key:

1. Go to Google Cloud Console → APIs & Services → Credentials
2. Click on your API key
3. Under "API restrictions", select "Restrict key"
4. Choose "Maps Embed API" and "Maps JavaScript API"
5. Under "Application restrictions", add your domain
6. Save changes

## Troubleshooting

### "Invalid API Key" Error

- ✅ **Fixed!** The app no longer uses a hardcoded invalid key
- If you added your own key and get this error:
  - Verify the key is correct
  - Check if Maps Embed API is enabled
  - Ensure the key is not restricted incorrectly

### Map Not Showing

- Check browser console for errors
- Verify API key is in `.env` file (not `.env.example`)
- Make sure frontend server was restarted after adding the key
- Check if Maps Embed API is enabled in Google Cloud Console

## Cost

- **Maps Embed API**: Free for most use cases (up to 25,000 requests per day)
- Check [Google Maps Pricing](https://developers.google.com/maps/billing-and-pricing/pricing) for details

## Recommendation

For most use cases, **you don't need an API key**. The "Open in Google Maps" button works perfectly and provides a better user experience with full Google Maps features.

