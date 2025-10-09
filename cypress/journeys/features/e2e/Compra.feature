Feature: Proceso de compra en Demoblaze
  Como usuario autenticado
  Quiero poder completar una compra
  Para obtener los productos seleccionados

  Scenario: Realizar una compra exitosa
    Given que tengo productos en mi carrito
    When hago clic en el botón "Place Order"
    And completo los datos de la orden con nombre, país y tarjeta
    And confirmo la compra
    Then debería mostrarse un mensaje con la confirmación y el ID de la transacción

  Scenario: Intentar realizar una compra sin productos en el carrito
    Given que mi carrito está vacío
    When hago clic en "Place Order"
    Then debería mostrarse un mensaje indicando que no hay productos para comprar
