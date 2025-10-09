import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

When('hago clic en el botón "Sign up"', function() {
  cy.get('#signin2').click();
});

When('ingreso un nuevo nombre de usuario', function() {
  this.usuario = `usuario_${Date.now()}`;
  cy.get('#sign-username').type(this.usuario);
});

When('escribo una contraseña válida', function() {
  this.password = `pass_${Date.now()}`;
  cy.get('#sign-password').type(this.password);
});

When('presiono el botón "Sign up"', function() {
  cy.get('button[onclick="register()"]').click();
});

Then('debería mostrarse un mensaje confirmando el registro exitoso', function() {
  cy.on('window:alert', (str) => {
    expect(str).to.equal('Sign up successful.');
  });
});

Then('guardo las credenciales del usuario', function() {
  // Las credenciales ya están guardadas en this.usuario y this.password
  cy.log(`Credenciales guardadas - Usuario: ${this.usuario}, Password: ${this.password}`);
});