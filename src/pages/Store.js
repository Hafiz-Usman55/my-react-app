import React from 'react'
import Store2 from './Store2'
import Footer from '../components/Footer'

const Store = () => {
  return (
    <div>
        <div className='container'>
            <div className='row'>
                <div className='col-lg-6 col-md-6 col-sm-6 pizzaImg'>
                    <h1 className='store-heading text-black' id='store-heading'>
                    Professional <br/> online stores  <br/> for entrepreneurs
                    </h1>
                    <p>Have the freedom to launch and grow your <br/> online store wherever, whenever.</p>

                    <button className='btn btn-lg mt-5 webBtn Btnsm'><span>Create Your Store</span></button>
                </div>
                <div className='col-lg-6 col-md-6 col-sm-6'>
                        
                    <img src='https://cdn2.editmysite.com/images/vue-landing-pages/online-store/header.jpg' className='storeImg' />
                </div>

                <div className='col-lg-6 col-md-6 col-sm-6 storeEcommerce'>
                    <img src='https://cdn2.editmysite.com/images/vue-landing-pages/online-store/theme.png' className='storeImg' />
                </div>
                <div className='col-lg-6 col-md-6 col-sm-6 eCommerce'>
                    <h1 className='store-heading' id='store-heading'>
                        Bring your e-Commerce <br/> online store to life
                    </h1>
                    <p>Choose a unique online store design with a <br/> customizable theme to showcase your products. Our <br/> easy-to-use drag & drop builder helps you launch your <br/> online store quickly.</p>
                    <button className='storeButn btn webBtn'><span>View Themes</span></button>
                </div>

                <h1 className='text-left mt-5 store-heading'>Grow your business with smart <br/> marketing tools</h1>
                
                <div className='col-lg-6 d-flex mt-5 wrapArea'>
                    <div className='col-lg-6 col-md-4 col-sm-4 emailBox'>
                        <h4 className='text-left'>Emails</h4>
                        <p className='text-left'>Use customizable email <br/> templates, like an abandoned <br/> cart or welcome email, to <br/> connect with your customers.</p>
                    </div>
                    <div className='col-lg-6 col-md-4 col-sm-6 emailBox'>
                    <h4 className='text-left'>SEO & Site Stats</h4>
                    <p className='text-left'>We optimize your site for SEO to <br/> help search engines discover <br/> you. Our analytics tools help <br/> you track site performance. <br/> Plus, you can further enhance <br/> your store with partners from <br/> our app center.</p>
                    </div>

                    <div className='col-lg-6 col-md-4 col-sm-2 mobileImg'>
                    <img src='https://cdn2.editmysite.com/images/vue-landing-pages/online-store/insights.jpg'/>
                </div>
                </div>
                

                <Store2/>

            </div>
        </div>
        <Footer/>
    </div>
  )
}

export default Store
