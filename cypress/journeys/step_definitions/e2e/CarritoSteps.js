import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";


// Obtenemos el entorno actual de Cypress
// Esto nos permite usar diferentes configuraciones según el entorno (TST, STG, etc.)
//const envi = Cypress.env('name');
// Obtenemos la URL base de la aplicación según el entorno
const tienda_url = Cypress.env('tienda_url');

When('selecciono un producto de la lista', function() {
  cy.get('.hrefch').first().click();
});

When('hago clic en el botón "Add to cart"', function() {
  cy.get('.btn-success').click();
});

Then('debería aparecer un mensaje confirmando que el producto fue agregado', function() {
  cy.on('window:alert', (msg) => {
    expect(msg).to.contain('Product added');
  });
});

Then('el carrito debería mostrar el nuevo producto', function() {
  cy.get('#cartur').click();
  cy.get('tbody tr').should('have.length.at.least', 1);
});

Given('que tengo al menos un producto agregado en mi carrito', function() {
  cy.visit(tienda_url + '/cart.html');
  cy.wait(5000)
  cy.get('tbody tr').should('exist');
});