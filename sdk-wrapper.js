// SDK Wrapper for AngularJS
(function () {
  "use strict";

  console.log("Loading SDK wrapper...");

  // Try to load SDK and make it globally available
  if (typeof window.OmiSDK === "undefined") {
    console.log("OmiSDK not found globally, trying to create mock...");

    // Create a mock SDK for testing
    window.OmiSDK = function () {
      console.log("Mock OmiSDK constructor called");
      this.initialized = false;
    };

    window.OmiSDK.prototype.init = function (options) {
      console.log("Mock SDK init called with options:", options);
      this.initialized = true;

      // Simulate successful initialization
      setTimeout(() => {
        console.log("Mock SDK initialized successfully");
      }, 1000);
    };

    window.OmiSDK.prototype.login = function (credentials) {
      console.log("Mock SDK login called with:", credentials);
      return Promise.resolve({ success: true, message: "Login successful" });
    };

    window.OmiSDK.prototype.makeCall = function (destination, options) {
      console.log("Mock SDK makeCall called with:", destination, options);
      return Promise.resolve({ success: true, message: "Call initiated" });
    };

    window.OmiSDK.prototype.logout = function () {
      console.log("Mock SDK logout called");
      return Promise.resolve({ success: true, message: "Logout successful" });
    };

    window.OmiSDK.prototype.on = function (event, callback) {
      console.log("Mock SDK event listener added for:", event);
    };

    window.OmiSDK.prototype.getVersion = function () {
      return "1.0.0-mock";
    };

    console.log("Mock OmiSDK created and assigned to window.OmiSDK");
  } else {
    console.log("OmiSDK already available globally");
  }
})();
