import React from 'react'
/**
 * CartModal Component
 * ------------------
 * Displays all cart items
 * Allows removal of items
 * Shows order summary
 */
export default function Cart(props) {
    const subTotal = props.cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const discount = subTotal * 0.10;
    const total = subTotal - discount;
    return (
        <div className="min-h-screen flex justify-center items-center audiowide-regular ">
            <div
                className="sm:w-[90%] md:w-[80%] lg:w-screen min-h-screen m-3 sm:h-auto rounded-2xl bg-orange-50 shadow-2xl p-4 sm:p-0 md:p-10 relative overflow-y-auto">
                <h1 className="text-[30px] font-semibold mt-[-20px] mb-[10px] ">Cart</h1>
                <div className="flex flex-col md:flex-row gap-6 w-full">
                    <div id="leftSdCart" className="md:w-[700px] h-screen bg-white shadow-2xl p-4 sm:p-0 md:p-3 rounded-xl  flex flex-col  gap-y-3 overflow-y-auto">
                        {props.cartItemsLength === 0 ? (
                            <div className='w-full h-full flex items-center justify-center'>
                                <p className="text-xl">Cart Is Empty</p>
                            </div>
                        ) : (
                            props.cartItems.map((item, index) => (
                                <div key={item.id} className="flex w-full gap-x-5 relative p-3 rounded-lg poppins shadow-xl  ">
                                    <img className="w-[30%] bg-white rounded-lg h-[180px]" src={item.image} alt="" />
                                    <div className="flex flex-col gap-y-6 p-2 w-[70%]">
                                        <h4 className="leading-5 font-semibold">{item.title} </h4>
                                        <p className="text-[10px] font-normal leading-5 line-clamp-2">{item.description}</p>
                                        <div id='quantity' className='flex gap-x-3 justify-evenly items-center rounded bg-black w-[30%] xl:w-[20%] text-white box-border'>
                                            <button
                                                className='text-white text-center rounded-full cursor-pointer'
                                                onClick={() => props.handleDecrement(item)}
                                            >-</button>
                                            <p>{item.quantity}</p>
                                            <button
                                                className='text-white text-center rounded-full cursor-pointer'
                                                onClick={() => props.handleIncrement(item)}
                                            >+</button>
                                        </div>
                                        <div className="flex justify-between items-center w-full mt-2">
                                            <h3 className="text-xl font-bold">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </h3>

                                            <button
                                                onClick={() => props.removeFromCart(item.id)}
                                                className="flex items-center gap-2 text-white text-sm font-medium bg-black h-[30px] p-2  rounded cursor-pointer">
                                                <i className="fa-solid fa-trash"></i>
                                                <p className='text-[12px] lg:text-[14px] hidden lg:block '>Remove From Cart</p>
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))
                        )}


                    </div>
                    <div id="rightSdCart" className="w-full md:w-[35%] h-screen bg-white shadow-2xl rounded-xl p-6 flex flex-col justify-between">

                        <div>
                            <h1 className="text-xl font-semibold mb-10">Order Summary</h1>

                            <div className="flex flex-col gap-y-4 text-[14px]">

                                <div className="flex text-[16px] justify-between">
                                    <p>Subtotal</p>
                                    <p>${subTotal.toFixed(2)}</p>
                                </div>

                                <div className="flex text-[16px] justify-between">
                                    <p>Shipping</p>
                                    <p className="text-green-600 font-medium">Free</p>
                                </div>

                                <div className="flex text-[16px] justify-between">
                                    <p>Discount</p>
                                    <p>${discount.toFixed(2)}</p>
                                </div>

                                <hr />

                                <div className="flex text-[16px] justify-between text-lg font-semibold">
                                    <p>Total</p>
                                    <p>${total.toFixed(2)}</p>
                                </div>

                            </div>
                        </div>

                        <button className="w-full h-[50px] rounded-lg text-white bg-black hover:bg-gray-800 transition cursor-pointer mt-6">
                            Proceed To Checkout
                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}
