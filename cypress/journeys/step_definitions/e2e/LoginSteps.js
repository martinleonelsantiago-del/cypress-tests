import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { GeneradorDatos } from "./Generador";

// Obtenemos el entorno actual de Cypress
// Esto nos permite usar diferentes configuraciones según el entorno (TST, STG, etc.)
//const envi = Cypress.env('name');
// Obtenemos la URL base de la aplicación según el entorno
const tienda_url = Cypress.env('tienda_url');

Given('existe un usuario registrado previamente', function() {
  // Si no hay usuario registrado en este contexto, crear uno
  if (!this.usuario || !this.password) {
    cy.log('Creando usuario para login...');
    
    cy.visit(tienda_url);
    cy.wait(3000);
    cy.get('#signin2').click();

    this.usuario = GeneradorDatos.generarUsuario();
    this.password = GeneradorDatos.generarPassword();

    cy.wait(2000);
    cy.get('#sign-username').should('be.visible');
    cy.get('#sign-password').should('be.visible');
    
    cy.get('#sign-username').type(this.usuario);
    cy.get('#sign-password').type(this.password);
    cy.get('button[onclick="register()"]').click();
    
    // Manejar el alert y cerrar el modal
    cy.on('window:alert', (str) => {
      expect(str).to.contain('Sign up successful');
    });
    
    // Esperar y cerrar el modal de registro
    cy.wait(1000);
    cy.get('body').type('{esc}'); // Cerrar modal con ESC
  }
});

When('hago clic en el botón "Log in"', function() {
  cy.get('#login2').click();
});

When('ingreso mi nombre de usuario registrado', function() {
  cy.wait(1000);
  cy.get('#loginusername').should('be.visible');
  cy.get('#loginusername').type(this.usuario);
});

When('escribo mi contraseña correcta', function() {
  cy.wait(1000);
  cy.get('#loginpassword').should('be.visible');
  cy.get('#loginpassword').type(this.password);
});

When('presiono el botón "Log in"', function() {
  cy.get('button[onclick="logIn()"]').click();
});

Then('debería ver mi nombre de usuario en la barra superior', function() {
  cy.wait(5000);
  cy.get('#nameofuser').should('contain.text', this.usuario);
});

// Para el escenario de credenciales inválidas
When('ingreso un nombre de usuario inexistente', function() {
  cy.get('#loginusername').type('usuario_inexistente_12345');
});

When('escribo una contraseña incorrecta', function() {
  cy.get('#loginpassword').type('password_incorrecta_12345');
});

Then('debería mostrarse un mensaje de error indicando que los datos son incorrectos', function() {
  cy.on('window:alert', (str) => {
    expect(str).to.contain('Wrong password');
  });
});