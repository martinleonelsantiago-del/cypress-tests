Feature: Registro de usuario en Demoblaze
  Como nuevo visitante
  Quiero poder crear una cuenta
  Para realizar compras en la tienda

  Scenario: Registrar un nuevo usuario con datos válidos
    Given que estoy en la página principal de Demoblaze
    When hago clic en el botón "Sign up"
    And ingreso un nuevo nombre de usuario
    And escribo una contraseña válida
    And presiono el botón "Sign up"
    Then debería mostrarse un mensaje confirmando el registro exitoso
    And guardo las credenciales del usuario