Feature: Navegación por categorías
  Como usuario visitante
  Quiero explorar los productos por categoría
  Para encontrar artículos de mi interés fácilmente

  Scenario: Navegar a la categoría de monitores
    Given que estoy en la página principal de Demoblaze
    When hago clic en la categoría "Monitors"
    Then debería ver una lista de productos correspondientes a monitores

  Scenario: Navegar a la categoría de laptops
    Given que estoy en la página principal de Demoblaze
    When hago clic en la categoría "Laptops"
    Then debería ver una lista de productos correspondientes a laptops
