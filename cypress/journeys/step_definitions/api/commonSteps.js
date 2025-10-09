import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

// Obtenemos el entorno actual de Cypress
// Esto nos permite usar diferentes configuraciones según el entorno (TST, STG, etc.)
//const envi = Cypress.env('name');
// Obtenemos la URL base de la aplicación según el entorno
const simpsons_url = Cypress.env('simpsons_url');

Given('que tengo la URL base de la API de Los Simpsons', function() {
  cy.log('Usando base URL: ' + simpsons_url);
});

When('realizo una solicitud GET a {string}', function(endpoint) {
  cy.request(simpsons_url + endpoint).then((res) => {
    response = res;
  });
});

Then('la respuesta debe tener un código de estado 200', () => {
  expect(response.status).to.eq(200);
});

Then('la lista de personajes no debe estar vacía', () => {
  expect(response.body.length).to.be.greaterThan(0);
});