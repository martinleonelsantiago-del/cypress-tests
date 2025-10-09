import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

When('hago clic en la categoría "Monitors"', function() {
  cy.contains('Monitors').click();
});

Then('debería ver una lista de productos correspondientes a monitores', function() {
  cy.get('.hrefch').should('exist');
  cy.get('a[href*="prod.html"]').contains('Apple monitor 24')
});

When('hago clic en la categoría "Laptops"', function() {
  cy.contains('Laptops').click();
});

Then('debería ver una lista de productos correspondientes a laptops', function() {
  cy.get('.hrefch').should('exist');
  cy.get('a[href*="prod.html"]').contains('Sony vaio i5')
});
