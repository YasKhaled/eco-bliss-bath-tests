describe('Smoke', () => {
  it('Home charge et affiche une grille de produits', () => {
    cy.visit('/')
    cy.get('img').should('exist') // au moins une carte avec image
    cy.contains(/consulter|détails|voir/i).should('exist') // bouton voir/consulter
  })
  
it('Page de connexion présente les champs', () => {
  cy.visit('/')

  // Ouvre la page de login (tolère plusieurs libellés)
  cy.contains(/connexion|se connecter|login/i).click()

  // On attend que la page et le formulaire soient là
  cy.url().should('match', /\/(#\/)?login/i)
  cy.get('form', { timeout: 10000 }).should('exist')

  // ✔️ Au moins 2 champs de saisie visibles dans le formulaire
  cy.get('form').within(() => {
    cy.get('input:visible, textarea:visible', { timeout: 10000 })
      .should('have.length.at.least', 2)
  })

  // ✔️ Un bouton pour soumettre la connexion
  cy.get('form button[type="submit"], form button')
    .filter(':visible')
    .contains(/connexion|se connecter|login/i)
    .should('exist')
})

  it('API up: GET /products → 200', () => {
    cy.request(`${Cypress.env('apiBase')}/products`).its('status').should('eq', 200)
  })
})
