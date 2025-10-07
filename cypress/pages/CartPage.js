class CartPage {
  goToCart() {
    cy.get('body').then(($body) => {
      if ($body.find("a[href*='view_cart'], .btn.btn-default.check_out").length) {
        cy.get("a[href*='view_cart'], .btn.btn-default.check_out").first().click({ force: true })
      } else {
        cy.visit('/view_cart')
      }
    })
  }

  assertCartHasProduct() {
    cy.url().should('include', 'view_cart')
    cy.get('.cart_info').should('exist')
    cy.get('.cart_description').should('exist')
    cy.contains(/subtotal|total/i).should('exist')
  }

 proceedToCheckout() {
    // clica em Proceed to Checkout
    cy.contains(/proceed to checkout/i).click()

    // 1) preferencial: procurar o modal que contém o texto "Register / Login"
    cy.get('body').then($body => {
      if ($body.find('.modal').length) {
        // se existe algum modal no DOM, buscar o modal que contenha o texto e clicar no link dentro dele
        cy.contains('.modal', /register \/ login/i, { timeout: 8000 })
          .should('be.visible')
          .within(() => {
            cy.get('a[href="/login"]').first().click()
          })
      } else {
        // 2) fallback: clicar no primeiro link visível com href="/login"
        cy.get('a[href="/login"]').filter(':visible').first().click()
      }
    })

    // 3) garantir que navegou para /login
    cy.url({ timeout: 10000 }).should('include', '/login')
  }
}

export default new CartPage()
