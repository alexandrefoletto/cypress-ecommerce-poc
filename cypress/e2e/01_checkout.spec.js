/// <reference types="cypress" />
import ProductsPage from '../pages/ProductsPage'
import CartPage from '../pages/CartPage'

describe('POC v1 - Fluxo crítico de compra (Add to cart -> Checkout)', () => {
  before(() => {
    cy.fixture('user').as('user')
  })

  it('Deve adicionar um produto ao carrinho e avançar até checkout', function () {
    cy.visit('/')
    ProductsPage.visit()
    cy.get('.features_items, .product-overlay').should('exist')
    ProductsPage.addFirstProductToCart()
    CartPage.goToCart()
    CartPage.assertCartHasProduct()
    CartPage.proceedToCheckout()

    // valida que estamos na tela de login/checkout
    cy.url().should('include', '/login')
  })
})
