class ProductsPage {
  visit() {
    cy.get('a[href="/products"]').click({ force: true })
  }

  addFirstProductToCart() {
    cy.get('.product-image-wrapper').first().within(() => {
      cy.contains(/add to cart/i).click({ force: true })
    })

    // Espera pelo modal e clica em "View Cart"
    cy.contains(/view cart/i).should('be.visible').click()
  }
}

export default new ProductsPage()
