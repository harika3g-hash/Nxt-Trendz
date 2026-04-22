// Write your code here

import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const sumarr = cartList.map(each => each.quantity * each.price)

      const sum = sumarr.reduce((partialSum, a) => partialSum + a, 0)

      return (
        <>
          <div className="cart-summary-container">
            <h1 className="cart-heading">Order Total :Rs {sum}/-</h1>
            <p>{cartList.length} Items in cart</p>
            <button>Checkout</button>
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)
export default CartSummary
