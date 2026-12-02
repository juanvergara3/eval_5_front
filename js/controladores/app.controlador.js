app.controller("TraduccionFrasesControlador", function ($scope) {
    $scope.vistaActual = "";
    $scope.menuDesplegado = false;

    $scope.cambiarVista = (vista) => {
        $scope.vistaActual = vista
    }
})