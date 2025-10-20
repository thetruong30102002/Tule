// About Controller
angular.module("myApp").controller("AboutController", [
  "$scope",
  function ($scope) {
    $scope.title = "About This Application";
    $scope.description =
      "This is a sample AngularJS 1.8.2 application demonstrating basic features and best practices.";

    $scope.technologies = [
      {
        name: "AngularJS",
        version: "1.8.2",
        description: "JavaScript framework for building web applications",
      },
      {
        name: "ngRoute",
        version: "1.8.2",
        description: "Routing module for single-page applications",
      },
      {
        name: "ngAnimate",
        version: "1.8.2",
        description: "Animation module for smooth transitions",
      },
    ];

    $scope.showDetails = function (tech) {
      alert(tech.name + " " + tech.version + ": " + tech.description);
    };
  },
]);
