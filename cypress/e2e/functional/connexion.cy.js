describe('Fonctionnel — Connexion', () => {
  const openLogin = () => {
    cy.visit('/')
    cy.contains(/connexion|se connecter|login/i).click()
    cy.url().should('match', /\/(#\/)?login/i)
    cy.get('form', { timeout: 10000 }).should('exist')
  }

  const fillAndSubmit = (email, password) => {
    cy.get('form').within(() => {
      // On exige au moins 2 champs visibles
      cy.get('input:visible', { timeout: 10000 })
        .should('have.length.at.least', 2)

      // 1er input => email/username
      cy.get('input:visible').eq(0).clear().type(email)

      // 2e input => mot de passe
      cy.get('input:visible').eq(1).clear().type(password, { log: false })

      // Bouton d'envoi (tolérant)
      cy.get('button[type="submit"], button')
        .contains(/connexion|se connecter|login/i)
        .click()
    })
  }

  it('Se connecte avec succès et voit le Panier', () => {
    openLogin()
    fillAndSubmit(Cypress.env('username'), Cypress.env('password'))
    cy.contains(/panier|cart/i, { timeout: 10000 }).should('be.visible')
  })

  it('Affiche une erreur si le mot de passe est incorrect', () => {
    openLogin()
    cy.intercept('POST', `${Cypress.env('apiBase')}/login`).as('apiLogin')
    fillAndSubmit(Cypress.env('username'), 'mauvaismdp')
    cy.contains(/erreur|incorrect|invalide|invalid/i, { timeout: 10000 }).should('exist')
    cy.url().should('match', /\/(#\/)?login/i)
    cy.wait('@apiLogin').its('response.statusCode').should('be.oneOf', [400, 401])
  })
})
