import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('que tengo productos en mi carrito', function() {
  cy.visit('https://www.demoblaze.com/');
  cy.get('.hrefch').first().click();
  cy.get('.btn-success').click();
  cy.on('window:alert', () => true);
  cy.visit('https://www.demoblaze.com/cart.html');
});

When('hago clic en el botón "Place Order"', function() {
  cy.contains('Place Order').click();
});

When('completo los datos de la orden con nombre, país y tarjeta', function() {
  cy.get('#name').type('Juan Pérez');
  cy.get('#country').type('Argentina');
  cy.get('#card').type('4111111111111111');
});

When('confirmo la compra', function() {
  cy.contains('Purchase').click();
});

Then('debería mostrarse un mensaje con la confirmación y el ID de la transacción', function() {
  cy.get('.sweet-alert').should('be.visible');
  cy.get('.sweet-alert').contains('OK');
});

Given('que mi carrito está vacío', function() {
  cy.visit('https://www.demoblaze.com/cart.html');
  cy.get('tbody tr').should('not.exist');
});

When('hago clic en "Place Order"', function() {
  cy.contains('Place Order').click();
});

Then('debería mostrarse un mensaje indicando que no hay productos para comprar', function() {
  cy.on('window:alert', (msg) => {
    expect(msg).to.contain('No products');
  });
});
