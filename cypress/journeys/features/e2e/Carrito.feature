Feature: Manejo del carrito de compras
  Como usuario de la tienda
  Quiero agregar y quitar productos del carrito
  Para gestionar mi compra antes del pago

  Scenario: Agregar un producto al carrito
    Given que estoy en la página principal de Demoblaze
    When selecciono un producto de la lista
    And hago clic en el botón "Add to cart"
    Then debería aparecer un mensaje confirmando que el producto fue agregado
    And el carrito debería mostrar el nuevo producto