Feature: Inicio de sesión en Demoblaze
  Como usuario registrado
  Quiero poder iniciar sesión en la tienda
  Para acceder a mis opciones personales y realizar compras

  Scenario: Iniciar sesión con credenciales válidas
    Given existe un usuario registrado previamente
    And que estoy en la página principal de Demoblaze
    When hago clic en el botón "Log in"
    And ingreso mi nombre de usuario registrado
    And escribo mi contraseña correcta
    And presiono el botón "Log in"
    Then debería ver mi nombre de usuario en la barra superior