import React from 'react'

const Store2 = () => {
  return (
    <div className='container'>
      <div className='row'>
        <div className='col-lg-12 col-md-12 '>
          <img src='https://www.ariaspectre.com/wp-content/uploads/2019/01/subheader_2.png' alt ="" className='mt-3 tableImg' width={1000} height={550} />
          <h1 className='store2Txt'>The freedom to <br /> work wherever, <br /> whenever</h1>
          <p className='store2para'>Our 5-star app for mobile and tablet lets you <br /> launch, edit and analyze your business with the <br /> same ease and power as our website. Enjoy the <br /> freedom to work on your online store while you <br /> are sitting at a coffee shop or out traveling for <br /> inspiration.</p>

          <h5 className='innerStore'>Available:</h5>
          <button className='store2Btn '><img src='https://cdn2.editmysite.com/images/landing-pages/global/online-store/mobile/app-store.png' /></button>
          <button className='store2Butn'><img src='https://cdn2.editmysite.com/images/landing-pages/global/online-store/mobile/google-play.png' /></button>
        </div>

        <h1 className='text-left mt-5 store-heading'>Features to maintain your <br /> store, all in one place</h1>

        <div className='col-lg-6 col-md-6 shippingArea'>
          <h4 className='text-left fw-bold mt-5'>Shipping</h4>
          <p>Our shipping tool makes sending your products <br /> domestically or internationally, easy. Get real-time <br />  shipping rates dynamically by carrier, address, weight <br /> and quantity.</p>

          <h4 className='text-left fw-bold mt-5'>Inventory</h4>
          <p>Easily track inventory and supply with advanced <br /> inventory management tools such as bulk import and <br /> export features to help you manage a growing online <br /> store.</p>


        </div>
        <div className='col-lg-6 col-md-6 shippingArea'>
          <img src='https://cdn2.editmysite.com/images/vue-landing-pages/online-store/insights2.jpg' width={650} />
        </div>

        <div className='col-lg-6 col-md-12 mt-5 shippingArea'>
          <img src='https://cdn2.editmysite.com/images/vue-landing-pages/online-store/store.jpg' width={550} />
        </div>


        <div className='col-lg-6  text-left mt-5'>
          <div className='d-flex'>
            <div className='col-lg-6 col-md-6'>
              <h4 className='fw-bold'>Coupons and Gift Cards</h4>
              <p>Create coupons with the <br /> coupon builder and make <br /> custom gift cards to increase <br /> sales.</p>
            </div>
            <div className='col-lg-6'>
              <h4 className='fw-bold'>Product Search and Badges</h4>
              <p>Help visitors find the items they <br /> are looking for with product <br /> search for your online store. <br /> Make products stand out with <br /> badges for sale items or when <br /> items are low in stock.</p>
            </div>
          </div>

          <div className='d-flex'>
            <div className='col-lg-6'>
              <h4 className='fw-bold'>Customer Reviews</h4>
              <p>Feature customer reviews to <br /> help people learn more about a <br /> product and increase interest.</p>
            </div>
            <div className='col-lg-6'>
              <h4 className='fw-bold'>Checkout</h4>
              <p>Accept payments using Square, <br /> Stripe or PayPal. Use the fully- <br />integrated shopping cart and <br /> automatic tax calculator.</p>
            </div>
          </div>
        </div>

        <h1 className='text-left mt-5 store-heading'>We’re here to help</h1>

        <div className='col-lg-6 col-md-6 col-sm-6 mt-5 userSection'>
          <p>You're not alone. We're here to guide you. <br /> Our intuitive platform walks you through all<br /> the steps to help you launch your online<br /> store with confidence.</p>
          <p>Reach us on chat, email or by phone. We’ll <br /> help you navigate each step — from setting<br /> up to launching and growing your<br /> business.</p>

          <button className='btn btn-lg mt-5  webBtn float-left'><span>Create Your Store</span></button>


        </div>
        <div className='col-lg-6 col-md-6 col-sm-6'>
          <img src='https://cdn2.editmysite.com/images/vue-landing-pages/online-store/smiles.jpg' className='store2Img' width={600} />
        </div>


{/* Accordian Code  */}


        <div className="container mt-5 mb-5">
          <div className="accordions">
            <div className="accordion">
              <input type="checkbox" id="question-1" />
              <label htmlFor="question-1" className="accordion__header" id="question-1">What is Technology?</label>
              <div className="accordion__content">
                <p>Technology is the use of scientific knowledge for practical purposes or applications, whether in industry or in our everyday lives. It includes everything from the wheel to computers to medicines to zippers and buttons on clothes.</p>
              </div>
            </div>
            <div className="accordion">
              <input type="checkbox" id="question-2" />
              <label htmlFor="question-2" className="accordion__header">What is the scope of the Information Technology?</label>
              <div className="accordion__content">
                <p>The scope of information technology (IT) is broad and encompasses various aspects. It includes the development, implementation, and management of computer systems, software, and networks. IT covers areas such as cybersecurity, database management, cloud computing, artificial intelligence, and data analytics.</p>
              </div>
            </div>
            <div className="accordion">
              <input type="checkbox" id="question-3" />
              <label htmlFor="question-3" className="accordion__header">Can I need  it technology</label>
              <div className="accordion__content">
                <p>Yes, you may need information technology (IT) in many aspects of your life, including communication, banking, and research. IT is the use of computers and other electronics to store, retrieve, and transmit data. It's a vital part of many businesses, and is used for a wide range of purposes,</p>
              </div>
            </div>
          </div>
        </div>







      </div>
    </div>
  )
}

export default Store2
