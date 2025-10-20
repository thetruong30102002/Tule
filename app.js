// Main AngularJS application module
angular
  .module("myApp", ["ngRoute", "ngAnimate"])
  .config([
    "$routeProvider",
    function ($routeProvider) {
      $routeProvider
        .when("/home", {
          templateUrl: "views/home.html",
          controller: "HomeController",
        })
        .when("/about", {
          templateUrl: "views/about.html",
          controller: "AboutController",
        })
        .when("/contact", {
          templateUrl: "views/contact.html",
          controller: "ContactController",
        })
        .otherwise({
          redirectTo: "/home",
        });
    },
  ])
  .run([
    "$rootScope",
    function ($rootScope) {
      $rootScope.appName = "AngularJS 1.8.2 App";
      $rootScope.version = "1.8.2";
      
      // Debug routing
      $rootScope.$on('$routeChangeSuccess', function(event, current, previous) {
        console.log("Route changed to:", current.$$route.originalPath);
        console.log("Controller:", current.$$route.controller);
      });
    },
  ]);
