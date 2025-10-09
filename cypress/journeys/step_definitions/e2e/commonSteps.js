import { Given } from '@badeball/cypress-cucumber-preprocessor'
// Obtenemos el entorno actual de Cypress
// Esto nos permite usar diferentes configuraciones según el entorno (TST, STG, etc.)
//const envi = Cypress.env('name');
// Obtenemos la URL base de la aplicación según el entorno
const tienda_url = Cypress.env('tienda_url');

Given('que estoy en la página principal de Demoblaze', function() {
  cy.visit(tienda_url)
})