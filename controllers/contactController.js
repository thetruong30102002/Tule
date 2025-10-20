// Contact Controller
angular.module("myApp").controller("ContactController", [
  "$scope",
  function ($scope) {
    $scope.title = "Contact Us";
    $scope.contactForm = {
      name: "",
      email: "",
      message: "",
    };

    $scope.submitForm = function () {
      if (
        $scope.contactForm.name &&
        $scope.contactForm.email &&
        $scope.contactForm.message
      ) {
        alert("Thank you for your message, " + $scope.contactForm.name + "!");
        $scope.contactForm = {
          name: "",
          email: "",
          message: "",
        };
      } else {
        alert("Please fill in all fields.");
      }
    };

    $scope.resetForm = function () {
      $scope.contactForm = {
        name: "",
        email: "",
        message: "",
      };
    };
  },
]);
