import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// Obtenemos el entorno actual de Cypress
// Esto nos permite usar diferentes configuraciones según el entorno (TST, STG, etc.)
//const envi = Cypress.env('name');
// Obtenemos la URL base de la aplicación según el entorno
const simpsons_url =  Cypress.env('simpsons_url');

let response;

Then('el campo {string} debe existir en la respuesta', function(campo) {
  expect(JSON.stringify(response)).to.have.property(campo);
});
