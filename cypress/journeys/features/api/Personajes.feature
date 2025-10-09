Feature: Consultar personajes de Los Simpsons
  Como consumidor de la API
  Quiero acceder a la información de los personajes
  Para validar que los datos devueltos sean consistentes

  Scenario: Obtener la lista completa de personajes
    Given que tengo la URL base de la API de Los Simpsons
    When realizo una solicitud GET a "/api/characters"
    Then la respuesta debe tener un código de estado 200

  Scenario: Obtener la información de un personaje específico
    Given que tengo la URL base de la API de Los Simpsons
    When realizo una solicitud GET a "/api/characters/1"
    Then la respuesta debe tener un código de estado 200
