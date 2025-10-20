# AngularJS 1.8.2 Application with MPT SDK

A modern AngularJS 1.8.2 single-page application with integrated MPT Call SDK for voice and video calling.

## Features

- **AngularJS 1.8.2** - Latest stable version of AngularJS
- **MPT SDK Integration** - Voice and video calling capabilities
- **Routing** - Client-side routing with ngRoute
- **Animations** - Smooth transitions with ngAnimate
- **Responsive Design** - Mobile-friendly interface
- **Modern UI** - Clean and professional styling
- **Real-time Events** - Socket.io based event handling
- **Call Controls** - Mute, Hold, Camera controls

## Project Structure

```
angularjs-app/
├── index.html              # Main HTML file with video/audio elements
├── app.js                  # Main application module
├── styles.css              # Global styles
├── package.json            # Dependencies and scripts
├── controllers/            # AngularJS controllers
│   ├── homeController.js   # Main controller with SDK integration
│   ├── aboutController.js
│   └── contactController.js
├── services/               # SDK services
│   ├── mpt/
│   │   └── index.js       # MptService wrapper class
│   └── sdk/
│       ├── index.js       # SDK exports
│       ├── omisdk.es.js   # MPT SDK library
│       └── omisdk.es.d.ts # TypeScript definitions
└── views/                  # HTML templates
    ├── home.html          # Home page with call controls
    ├── about.html
    └── contact.html
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

   ```bash
   cd angularjs-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## MPT SDK Usage

### Automatic Initialization

The MPT SDK automatically initializes when you load the home page. You'll see:

1. **Debug Panel** - Shows SDK availability and current states
2. **SDK Dashboard** - Displays App State and Call State
3. **Login Section** - Appears when you need to login
4. **Call Controls** - Appears after successful login

### SDK Events

The SDK emits two main event types:

#### AppEvent
- `auto_connect` - SDK is attempting to reconnect automatically
- `not_auto_connect` - User needs to login manually
- `token_expired` - Session expired, re-login required
- `connected` - Successfully connected to MPT server

#### CallEvent
- `call_incoming` - Receiving an incoming call
- `call_outgoing` - Making an outgoing call
- `call_connected` - Call is connecting
- `call_answered` - Call has been answered
- `call_hangup` - Call has ended

### How to Use

1. **Login**
   - Wait for SDK to initialize (check Debug Panel)
   - Enter your username and password
   - Click "Login" button

2. **Make a Call**
   - Enter phone number in the input field
   - Click "Make Call" button
   - Call controls will appear

3. **Answer Incoming Call**
   - When a call comes in, you'll see "Incoming Call" panel
   - Click "Answer" to accept or "Reject" to decline

4. **During Call**
   - **Mute/Unmute**: Toggle microphone
   - **Hold/Unhold**: Put call on hold
   - **Camera On/Off**: Toggle camera (video calls only)
   - **Switch Camera**: Switch between front/back camera
   - **Hang Up**: End the call

5. **Logout**
   - Click "Logout" button to disconnect

### Console Logs

Open browser console (F12) to see detailed SDK logs:
- 🔧 Module loading logs
- ✅ Initialization success logs
- 📡 AppEvent logs
- 📞 CallEvent logs
- ❌ Error logs

### Troubleshooting

If SDK doesn't load:
1. Check browser console for errors
2. Verify `omisdk.es.js` file exists in `services/sdk/`
3. Try clicking "Reinitialize SDK" button
4. Refresh the page
5. Check network tab for failed module loads

### Alternative Setup

If you prefer to use a different HTTP server:

1. Install dependencies:

   ```bash
   npm install
   ```

2. Use any HTTP server to serve the files:

   ```bash
   # Using Python
   python -m http.server 8080

   # Using PHP
   php -S localhost:8080

   # Using Node.js serve
   npx serve -p 8080
   ```

## Available Scripts

- `npm start` - Start the development server
- `npm run dev` - Alternative command to start development server
- `npm run build` - No build process needed for AngularJS

## Application Pages

### Home Page

- Welcome message
- Feature list
- Real-time clock
- Interactive demo

### About Page

- Technology information
- Application details
- Interactive technology cards

### Contact Page

- Contact form with validation
- Contact information
- Form submission handling

## Technologies Used

- **AngularJS 1.8.2** - JavaScript framework
- **ngRoute 1.8.2** - Routing module
- **ngAnimate 1.8.2** - Animation module
- **CSS3** - Modern styling
- **HTML5** - Semantic markup

## Development

### Adding New Routes

1. Add route configuration in `app.js`:

   ```javascript
   .when('/new-page', {
       templateUrl: 'views/new-page.html',
       controller: 'NewPageController'
   })
   ```

2. Create controller in `controllers/newPageController.js`
3. Create template in `views/new-page.html`

### Adding New Controllers

Create a new controller file in the `controllers/` directory:

```javascript
angular.module("myApp").controller("NewController", [
  "$scope",
  function ($scope) {
    $scope.title = "New Page";
    // Controller logic here
  },
]);
```

### Styling

- Global styles are in `styles.css`
- Responsive design included
- CSS animations for smooth transitions
- Modern gradient backgrounds and shadows

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Internet Explorer 11+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue in the repository or contact the development team.
