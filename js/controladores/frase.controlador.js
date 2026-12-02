app.controller("FraseControlador", function ($scope, FraseServicio, TraduccionServicio, IdiomaServicio) {
    $scope.frases = [];
    $scope.idiomas = [];
    $scope.traduccionesFrase = [];

    $scope.formFrase = {};
    $scope.formTraduccion = {};

    $scope.fraseSeleccionada = null;

    $scope.inicializar = () => {
        FraseServicio.listar().then(
            data => {
                $scope.frases = data.map(fraseJson => new Frase(fraseJson));
            });
        IdiomaServicio.listar().then(data => {
            $scope.idiomas = data.map(idiomaJson => new Idioma(idiomaJson));
        });
    }

    $scope.editarFrase = (frase) => {
        $scope.formFrase = angular.copy(frase);
    }

    $scope.guardarFrase = () => {
        var fraseGuardar = new Frase($scope.formFrase);

        if ($scope.formFrase.id) {
            FraseServicio.modificar(fraseGuardar).then(() => $scope.inicializar());
        } else {
            FraseServicio.agregar(fraseGuardar).then(() => $scope.inicializar());
        }
        $scope.formFrase = {};
    }

    $scope.limpiarFrase = () => {
        $scope.formFrase = {};
    }

    $scope.eliminarFrase = (id) => {
        if (confirm("¿Deseas eliminar esta frase?")) {
            FraseServicio.eliminar(id).then((respuesta) => {
                if (respuesta) {
                    $scope.inicializar();
                } else {
                    alert("No se puedo eliminar la frase")
                }
            });
        }
    }

    $scope.seleccionarFrase = (frase) => {
        $scope.fraseSeleccionada = frase;
        $scope.cargarTraduccionesFrase(frase.id);
        $scope.formTraduccion = {idFrase: frase.id, idIdioma: 0, textoTraduccion: ""};
    }

    /**********  Traducciones  **********/

    $scope.cargarTraduccionesFrase = (idFrase) => {
        TraduccionServicio.listarPorFrase(idFrase).then((data) => {
            $scope.traduccionesFrase = data.map(traduccionJson => new Traduccion(traduccionJson))
        });
    }

    $scope.guardarTraduccion = () => {
        TraduccionServicio.guardar($scope.formTraduccion).then(
            () => {
                $scope.cargarTraduccionesFrase($scope.fraseSeleccionada.id);
                $scope.formTraduccion.textoTraduccion = "";
            }
        );
    }

    $scope.editarTraduccion = (traduccion) => {
        $scope.formTraduccion = {
            idFrase: traduccion.frase.id,
            idIdioma: traduccion.idioma.id,
            textoTraduccion: traduccion.texto
        };
    }

    $scope.eliminarTraduccion = (idIdioma, idFrase) => {
        TraduccionServicio.eliminar(idIdioma, idFrase).then(
            () => {
                $scope.cargarTraduccionesFrase($scope.fraseSeleccionada.id);
            }
        );
    }

    $scope.inicializar();
});