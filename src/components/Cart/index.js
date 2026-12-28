import CartContext from '../../context/CartContext'
import NavBar from '../NavBar'
import CartListView from '../CartListView'
import CartTotal from '../CartTotal'
import EmptyCart from '../EmptyCart'
import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const showEmptyView = cartList.length === 0

      return (
        <>
          <NavBar />
          <div className="cart">
            {showEmptyView ? (
              <EmptyCart />
            ) : (
              <div className="cart_container">
                <div className="cart_list_table">
                  <div className="cart_headers">
                    <p className="cart_header_text">Item</p>
                    <p className="cart_header_text">Quantity</p>
                    <p className="cart_header_text">Price</p>
                  </div>
                  <CartListView />
                  <hr className="cart_line" />
                  <CartTotal />
                </div>
              </div>
            )}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default Cart
