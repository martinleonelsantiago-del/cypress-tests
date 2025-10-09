Feature: Verificar el estado general de la API
  Como consumidor de la API
  Quiero asegurarme de que la API esté disponible
  Para saber que puedo ejecutar pruebas correctamente

  Scenario: Verificar que la API responde correctamente
    Given que tengo la URL base de la API de Los Simpsons
    When realizo una solicitud GET a "/api"
    Then la respuesta debe tener un código de estado 200