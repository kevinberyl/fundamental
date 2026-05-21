import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import PageBanner from '../components/PageBanner';

const steps = ['Shipping', 'Payment', 'Review'];

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const [shipping, setShipping] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'IN' });
  
  // Payment methods: 'card', 'upi', 'cod'
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [payment, setPayment] = useState({ cardName: '', cardNumber: '', expiry: '', cvv: '', upiId: '' });

  // Free shipping threshold updated for INR (e.g., free above 5000 INR)
  const shippingCost = totalPrice > 5000 ? 0 : 500;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shippingCost + tax;

  const handleShippingChange = e => setShipping(p => ({ ...p, [e.target.name]: e.target.value }));
  const handlePaymentChange = e => setPayment(p => ({ ...p, [e.target.name]: e.target.value }));

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      clearCart();
    }, 2000);
  };

  const isPaymentValid = () => {
    if (paymentMethod === 'card') return payment.cardName && payment.cardNumber && payment.expiry && payment.cvv;
    if (paymentMethod === 'upi') return payment.upiId.includes('@');
    if (paymentMethod === 'cod') return true;
    return false;
  };

  if (placed) return (
    <main className="pt-28 pb-20">
      <div className="max-w-lg mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-6">🎉</div>
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-3">Order Placed!</h1>
          <p className="text-gray-500 mb-2">Thank you for your order, <strong>{shipping.firstName}</strong>!</p>
          <p className="text-gray-500 mb-8">A confirmation email has been sent to <strong>{shipping.email}</strong>.</p>
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
            <p className="text-sm text-gray-500 mb-2">Order Total: <span className="font-bold text-gray-900">{formatINR(orderTotal)}</span></p>
            <p className="text-sm text-gray-500 mb-2">Payment Method: <span className="font-bold text-gray-900 uppercase">{paymentMethod}</span></p>
            <p className="text-sm text-gray-500">Estimated Delivery: <span className="font-bold text-gray-900">3–5 Business Days</span></p>
          </div>
          <div className="flex gap-4 justify-center">
            <Link to="/" className="btn-primary rounded-lg px-8 py-3">Go Home</Link>
            <Link to="/shop" className="btn-outline rounded-lg px-8 py-3">Continue Shopping</Link>
          </div>
        </motion.div>
      </div>
    </main>
  );

  if (cart.length === 0) return (
    <main className="pt-28 pb-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
      <Link to="/shop" className="btn-primary rounded-lg px-8 py-3">Shop Now</Link>
    </main>
  );

  return (
    <main>
      <PageBanner title="Checkout" breadcrumbs={['Home', 'Cart', 'Checkout']} />

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-center gap-0 mb-10">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className={`flex flex-col items-center ${i < step ? 'cursor-pointer' : ''}`} onClick={() => i < step && setStep(i)}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    i < step ? 'bg-green-500 text-white' : i === step ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs mt-1 font-medium ${i === step ? 'text-primary' : 'text-gray-400'}`}>{s}</span>
                </div>
                {i < steps.length - 1 && <div className={`w-20 h-0.5 mt-[-14px] mx-2 transition-colors duration-300 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                {step === 0 && (
                  <div>
                    <h2 className="font-bold text-xl text-gray-900 mb-6">Shipping Information</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { name: 'firstName', label: 'First Name', placeholder: 'John', col: 1 },
                        { name: 'lastName', label: 'Last Name', placeholder: 'Smith', col: 1 },
                        { name: 'email', label: 'Email', placeholder: 'john@example.com', type: 'email', col: 2 },
                        { name: 'phone', label: 'Phone', placeholder: '+91 98765 43210', col: 1 },
                        { name: 'address', label: 'Street Address', placeholder: '123 Main Street', col: 2 },
                        { name: 'city', label: 'City', placeholder: 'Mumbai', col: 1 },
                        { name: 'state', label: 'State', placeholder: 'Maharashtra', col: 1 },
                        { name: 'zip', label: 'PIN Code', placeholder: '400001', col: 1 },
                      ].map(field => (
                        <div key={field.name} className={field.col === 2 ? 'sm:col-span-2' : ''}>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                          <input
                            type={field.type || 'text'}
                            name={field.name}
                            value={shipping[field.name]}
                            onChange={handleShippingChange}
                            placeholder={field.placeholder}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => setStep(1)}
                      disabled={!shipping.firstName || !shipping.email || !shipping.address}
                      className="btn-primary rounded-xl py-3.5 px-8 mt-6 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Continue to Payment →
                    </button>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="font-bold text-xl text-gray-900 mb-6">Payment Details</h2>
                    <div className="flex gap-3 mb-6">
                      {[
                        { id: 'upi', label: '📱 UPI' },
                        { id: 'card', label: '💳 Card' },
                        { id: 'cod', label: '💵 COD' }
                      ].map(m => (
                        <button 
                          key={m.id} 
                          onClick={() => setPaymentMethod(m.id)}
                          className={`flex-1 border-2 rounded-xl py-3 text-sm font-bold transition-colors ${
                            paymentMethod === m.id ? 'border-primary text-primary bg-green-50' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-6">
                      {paymentMethod === 'upi' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                          <div className="text-center mb-6">
                            <div className="w-32 h-32 bg-white border-2 border-dashed border-gray-300 mx-auto rounded-lg flex items-center justify-center mb-4">
                              <span className="text-gray-400 text-sm">QR Code</span>
                            </div>
                            <p className="text-sm text-gray-600">Scan with any UPI app to pay</p>
                          </div>
                          <div className="flex items-center gap-4 mb-4">
                            <div className="h-px bg-gray-200 flex-1"></div>
                            <span className="text-xs text-gray-400 font-bold uppercase">OR</span>
                            <div className="h-px bg-gray-200 flex-1"></div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Enter UPI ID</label>
                            <input type="text" name="upiId" value={payment.upiId} onChange={handlePaymentChange} placeholder="username@upi" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'card' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 bg-gray-50 p-6 rounded-xl border border-gray-100">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Name on Card</label>
                            <input type="text" name="cardName" value={payment.cardName} onChange={handlePaymentChange} placeholder="John Smith" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                            <input type="text" name="cardNumber" value={payment.cardNumber} onChange={handlePaymentChange} placeholder="1234 5678 9012 3456" maxLength={19} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                              <input type="text" name="expiry" value={payment.expiry} onChange={handlePaymentChange} placeholder="MM/YY" maxLength={5} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1.5">CVV</label>
                              <input type="text" name="cvv" value={payment.cvv} onChange={handlePaymentChange} placeholder="123" maxLength={4} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'cod' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-50 p-6 rounded-xl border border-green-100 flex gap-4">
                          <div className="text-3xl">📦</div>
                          <div>
                            <h4 className="font-bold text-green-900 mb-1">Cash on Delivery</h4>
                            <p className="text-sm text-green-700">You will pay {formatINR(orderTotal)} in cash when your order is delivered.</p>
                          </div>
                        </motion.div>
                      )}
                    </div>
                    <div className="flex gap-4 mt-6">
                      <button onClick={() => setStep(0)} className="btn-outline rounded-xl py-3 px-6">← Back</button>
                      <button onClick={() => setStep(2)} disabled={!isPaymentValid()} className="btn-primary rounded-xl py-3 px-8 disabled:opacity-40 disabled:cursor-not-allowed">
                        Review Order →
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-bold text-xl text-gray-900 mb-6">Review Your Order</h2>
                    <div className="space-y-3 mb-6">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                          <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
                          <div className="flex-1">
                            <p className="font-semibold text-sm text-gray-900">{item.name}</p>
                            <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-bold text-primary">{formatINR(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-2 mb-6">
                      <p className="text-gray-500">Ship to: <span className="text-gray-900 font-medium">{shipping.firstName} {shipping.lastName}, {shipping.city}, {shipping.state}</span></p>
                      <p className="text-gray-500">Payment: <span className="text-gray-900 font-medium uppercase">
                        {paymentMethod === 'card' ? `Card ending in ****${payment.cardNumber.slice(-4) || '****'}` : paymentMethod === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery'}
                      </span></p>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => setStep(1)} className="btn-outline rounded-xl py-3 px-6">← Back</button>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={placeOrder}
                        disabled={placing}
                        className="flex-1 btn-primary rounded-xl py-3.5 justify-center disabled:opacity-70"
                      >
                        {placing ? (
                          <span className="flex items-center gap-2">
                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Placing Order...
                          </span>
                        ) : `Place Order · ${formatINR(orderTotal)}`}
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            <div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-gray-900 mb-5">Order Summary</h3>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatINR(totalPrice)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className={shippingCost === 0 ? 'text-green-600 font-bold' : ''}>{shippingCost === 0 ? 'FREE' : formatINR(shippingCost)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>{formatINR(tax)}</span></div>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">{formatINR(orderTotal)}</span>
                </div>
                <div className="mt-4 text-xs text-gray-400 flex items-center justify-center gap-1">
                  <span>🔒</span> Secure & encrypted checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
