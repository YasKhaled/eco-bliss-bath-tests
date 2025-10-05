// cypress/support/commands.js

// Login API -> enregistre le token dans Cypress.env('token')
Cypress.Commands.add('apiLogin', () => {
  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiBase')}/login`,
    headers: { 'Content-Type': 'application/json' },
    failOnStatusCode: false,
    body: {
      username: Cypress.env('username'),
      password: Cypress.env('password'),
    },
  }).then((resp) => {
    expect(resp.status, 'login status').to.eq(200)
    expect(resp.body, 'login body').to.have.property('token')
    Cypress.env('token', resp.body.token)
    return resp.body.token
  })
})

// Entêtes avec le token
Cypress.Commands.add('apiAuthHeaders', () => {
  const token = Cypress.env('token')
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
})

// Ouvre la page de login de façon robuste
Cypress.Commands.add('uiOpenLogin', () => {
  cy.visit('/')
  cy.contains(/connexion|se connecter|login/i).click()
  cy.url().should('match', /\/(#\/)?login/i)
  cy.get('form', { timeout: 10000 }).should('exist')
})

// Remplit le formulaire et soumet
Cypress.Commands.add('uiFillLogin', (email, password) => {
  cy.get('form').within(() => {
    // champ email (plusieurs possibilités)
    cy.get('input[formcontrolname="email"], input[name="email"], input[type="email"], input[placeholder*="mail" i]')
      .first()
      .clear()
      .type(email)

    // champ mot de passe (plusieurs possibilités)
    cy.get('input[formcontrolname="password"], input[name="password"], input[type="password"], input[placeholder*="mot" i], input[placeholder*="pass" i]')
      .first()
      .clear()
      .type(password)

    // bouton envoyer
    cy.get('button[type="submit"], button')
      .contains(/connexion|se connecter|login/i)
      .click()
  })
})
