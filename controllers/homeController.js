// Home Controller
console.log("Loading HomeController...");
angular.module("myApp").controller("HomeController", [
  "$scope",
  "$timeout",
  function ($scope, $timeout) {
    console.log("HomeController function called!");
    $scope.title = "";
    $scope.message = "";
    $scope.features = [];

    $scope.currentTime = new Date();

    // SDK Integration - State Management
    $scope.appState = "loading"; // loading, login, connected
    $scope.callState = "idle"; // idle, incoming, outgoing, connecting, answered
    $scope.callType = null; // VOICE, VIDEO
    $scope.isCameraOn = false;
    $scope.isMuted = false;
    $scope.isOnHold = false;
    $scope.mptServiceAvailable = false; // Track if SDK is loaded

    $scope.sdkStatus = "Waiting for SDK to load...";
    $scope.isLoggedIn = false;
    $scope.loginForm = {
      username: "",
      password: "",
    };
    $scope.callDestination = "";

    // Check SDK availability periodically
    function checkSDKAvailability() {
      $scope.mptServiceAvailable = typeof window.mptService !== "undefined";
      if (!$scope.mptServiceAvailable) {
        $timeout(checkSDKAvailability, 100);
      }
    }
    checkSDKAvailability();

    // Controller loaded
    console.log("==============================================");
    console.log("=== HomeController START ===");
    console.log("==============================================");
    console.log("⏰ Timestamp:", new Date().toISOString());
    console.log("🔍 Checking SDK availability...");
    console.log("   window.mptService:", window);
    console.log("   window.mptService available:", window.mptService);
    if (typeof window.mptService !== "undefined") {
      console.log("   ✅ SDK IS AVAILABLE at controller load");
    } else {
      console.log("   ⚠️ SDK NOT YET AVAILABLE at controller load");
    }
    console.log("==============================================");

    // Initialize SDK (equivalent to ngOnInit in Angular)
    function initializeSDK() {
      try {
        console.log("=== INITIALIZING MPT SDK ===");
        console.log("window.mptService:", window.mptService);

        if (typeof window.mptService === "undefined") {
          console.error("❌ SDK not available globally");
          $scope.sdkStatus = "SDK not loaded - please check console";
          $scope.appState = "login";
          return;
        }

        // Initialize SDK
        console.log("window.mptService:", window.mptService);

        console.log("✅ Calling mptService.initSDK()...");
        window.mptService.initSDK();
        console.log("window.mptService:", window.mptService);

        $scope.sdkStatus = "SDK initialized, waiting for connection...";
        console.log("✅ SDK initSDK() called successfully");

        // Listen to SDK events - AppEvent
        console.log("📡 Registering AppEvent listener...");
        window.mptService.socketEvent("AppEvent", function (event) {
          console.log("📡 AppEvent received:", event);

          $scope.$apply(function () {
            if (event.type === "auto_connect") {
              console.log("🔄 Auto connecting...");
              $scope.appState = "loading";
              $scope.sdkStatus = "Auto connecting...";
            } else if (event.type === "not_auto_connect") {
              console.log("🔐 Not auto connect, please login");
              $scope.appState = "login";
              $scope.sdkStatus = "Please login";
            } else if (event.type === "token_expired") {
              console.log("⚠️ Token expired");
              $scope.appState = "login";
              $scope.sdkStatus = "Token expired, please login again";
              $scope.isLoggedIn = false;
            } else if (event.type === "logged_out") {
              console.log("🚪 Logged out");
              $scope.appState = "login";
              $scope.sdkStatus = "Logged out, please login again";
              $scope.isLoggedIn = false;
            } else if (event.type === "connected") {
              console.log("✅ Connected to SDK!");
              $scope.appState = "connected";
              $scope.isLoggedIn = true;
              $scope.sdkStatus = "Connected";
            }
          });
        });

        // Listen to SDK events - CallEvent
        console.log("📞 Registering CallEvent listener...");
        window.mptService.socketEvent("CallEvent", function (event) {
          console.log("📞 CallEvent received:", event);

          $scope.$apply(function () {
            if (event.type === "call_connected") {
              $scope.callState = "connecting";
              $scope.sdkStatus = "Call connecting...";
            } else if (event.type === "call_incoming") {
              $scope.callState = "incoming";
              $scope.callType = event.callType || "VOICE";
              $scope.sdkStatus = "Incoming call (" + $scope.callType + ")";
            } else if (event.type === "call_outgoing") {
              $scope.callState = "outgoing";
              $scope.callType = event.callType || "VOICE";
              $scope.sdkStatus = "Outgoing call...";
            } else if (event.type === "call_answered") {
              $scope.callState = "answered";
              $scope.sdkStatus = "Call in progress";
            } else if (event.type === "call_hangup") {
              $scope.callState = "idle";
              $scope.callType = null;
              $scope.isCameraOn = false;
              $scope.sdkStatus = "Call ended";
            }
          });
        });

        console.log("✅ Event listeners registered successfully!");
        console.log("✅ Waiting for SDK to emit AppEvent...");
        console.log(
          "💡 SDK should now emit 'not_auto_connect' or 'auto_connect' event"
        );

        // Debug: Check if SDK has the on method
        console.log("🔍 SDK methods available:");
        console.log("   - initSDK:", typeof window.mptService.initSDK);
        console.log(
          "   - socketEvent (on):",
          typeof window.mptService.socketEvent
        );
        console.log("   - on:", typeof window.mptService.on);
      } catch (error) {
        console.error("❌ SDK initialization error:", error);
        console.error("Error details:", error.stack);
        $scope.sdkStatus = "SDK initialization error: " + error.message;
        $scope.appState = "login";
      }
    }

    // Manual init SDK function (for button click)
    $scope.initSDK = function () {
      console.log("🔄 Reinitializing SDK...");
      initializeSDK();
    };

    // Test event listeners
    $scope.testEventListeners = function () {
      console.log("🧪 Testing event listeners...");

      if (typeof window.mptService === "undefined") {
        console.error("❌ SDK not available");
        alert("SDK not available!");
        return;
      }

      // Test if event listeners are working
      console.log("🔍 Checking registered events on SDK...");

      // Try to emit a test event manually
      console.log("📤 Attempting to check SDK socket connection...");
      console.log("SDK instance:", window.mptService);
      console.log("SDK socket:", window.mptService.socket);

      if (window.mptService.socket) {
        console.log("✅ Socket exists!");
        console.log("Socket connected:", window.mptService.socket.connected);
        console.log("Socket id:", window.mptService.socket.id);
      } else {
        console.log("⚠️ Socket not available yet");
      }

      alert("Check console for SDK debug info!");
    };

    // Login function
    $scope.login = function () {
      if ($scope.loginForm.username && $scope.loginForm.password) {
        if (typeof window.mptService !== "undefined") {
          window.mptService
            .serviceLogin($scope.loginForm.username, $scope.loginForm.password)
            .then((response) => {
              $scope.$apply(function () {
                if (response && response.success) {
                  $scope.isLoggedIn = true;
                  $scope.sdkStatus = "Logged in successfully";
                } else {
                  $scope.sdkStatus = "Login failed";
                }
              });
            })
            .catch((error) => {
              console.error("Login error:", error);
              $scope.$apply(function () {
                $scope.sdkStatus = "Login error: " + error.message;
              });
            });
        } else {
          $scope.sdkStatus = "SDK not available";
        }
      } else {
        alert("Please enter username and password");
      }
    };

    // Logout function
    $scope.logout = function () {
      if (typeof window.mptService !== "undefined") {
        window.mptService
          .serviceLogout()
          .then(() => {
            $scope.$apply(function () {
              $scope.isLoggedIn = false;
              $scope.sdkStatus = "Logged out";
            });
          })
          .catch((error) => {
            console.error("Logout error:", error);
          });
      } else {
        $scope.sdkStatus = "SDK not available";
      }
    };

    // Make call function
    $scope.makeCall = function (destination) {
      destination = destination || $scope.callDestination;
      if (destination) {
        if (typeof window.mptService !== "undefined") {
          window.mptService
            .serviceMakeCall(destination)
            .then((response) => {
              $scope.$apply(function () {
                $scope.sdkStatus = "Call initiated to " + destination;
                $scope.callDestination = ""; // Clear input
              });
            })
            .catch((error) => {
              console.error("Call error:", error);
              $scope.$apply(function () {
                $scope.sdkStatus = "Call failed: " + error.message;
              });
            });
        } else {
          $scope.sdkStatus = "SDK not available";
        }
      } else {
        alert("Please enter phone number");
      }
    };

    // Answer call function
    $scope.answerCall = function (options) {
      if (typeof window.mptService !== "undefined") {
        window.mptService
          .serviceAnswerCall(options || {})
          .then((response) => {
            console.log("Call answered:", response);
          })
          .catch((error) => {
            console.error("Answer call error:", error);
          });
      }
    };

    // Reject call function
    $scope.rejectCall = function () {
      if (typeof window.mptService !== "undefined") {
        window.mptService
          .serviceRejectCall()
          .then((response) => {
            console.log("Call rejected:", response);
          })
          .catch((error) => {
            console.error("Reject call error:", error);
          });
      }
    };

    // Hangup call function
    $scope.hangupCall = function () {
      if (typeof window.mptService !== "undefined") {
        window.mptService
          .serviceHangup()
          .then((response) => {
            console.log("Call ended:", response);
          })
          .catch((error) => {
            console.error("Hangup error:", error);
          });
      }
    };

    // Toggle mute function
    $scope.toggleMute = function () {
      if (typeof window.mptService !== "undefined") {
        if ($scope.isMuted) {
          window.mptService.serviceUnmute();
          $scope.isMuted = false;
        } else {
          window.mptService.serviceMute();
          $scope.isMuted = true;
        }
      }
    };

    // Toggle hold function
    $scope.toggleHold = function () {
      if (typeof window.mptService !== "undefined") {
        if ($scope.isOnHold) {
          window.mptService.serviceUnhold();
          $scope.isOnHold = false;
        } else {
          window.mptService.serviceHold();
          $scope.isOnHold = true;
        }
      }
    };

    // Toggle camera function
    $scope.toggleCamera = function () {
      if (typeof window.mptService !== "undefined") {
        if ($scope.isCameraOn) {
          window.mptService.serviceCameraOff();
          $scope.isCameraOn = false;
        } else {
          window.mptService.serviceCameraOn();
          $scope.isCameraOn = true;
        }
      }
    };

    // Switch video camera function
    $scope.switchCamera = function () {
      if (typeof window.mptService !== "undefined") {
        window.mptService
          .serviceSwitchVideo()
          .then((response) => {
            console.log("Camera switched:", response);
          })
          .catch((error) => {
            console.error("Switch camera error:", error);
          });
      }
    };

    // Update time every second
    setInterval(function () {
      $scope.$apply(function () {
        $scope.currentTime = new Date();
      });
    }, 1000);

    // Auto-initialize SDK when controller loads (equivalent to ngOnInit)
    // Use retry logic to ensure SDK is loaded before initializing
    function tryInitializeSDK(retries) {
      retries = retries || 0;

      // Update availability flag
      $scope.mptServiceAvailable = typeof window.mptService !== "undefined";

      if (typeof window.mptService !== "undefined") {
        console.log(
          "✅ SDK available after " + retries + " retries, initializing..."
        );
        initializeSDK();
      } else if (retries < 10) {
        console.log("⏳ SDK not yet available, retry " + (retries + 1) + "/10");
        $scope.sdkStatus = "Loading SDK... (" + (retries + 1) + "/10)";
        $timeout(function () {
          tryInitializeSDK(retries + 1);
        }, 200);
      } else {
        console.error("❌ SDK failed to load after 10 retries");
        $scope.sdkStatus = "SDK failed to load - please refresh page";
        $scope.appState = "login";
      }
    }

    // Start initialization attempt
    console.log("");
    console.log("==============================================");
    console.log("🚀 STARTING SDK INITIALIZATION SEQUENCE...");
    console.log("==============================================");
    console.log("⏳ Will attempt initialization in 100ms...");

    $timeout(function () {
      console.log("⏰ 100ms passed, starting tryInitializeSDK(0)...");
      tryInitializeSDK(0);
    }, 100);
  },
]);
