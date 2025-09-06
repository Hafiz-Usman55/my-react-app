import React from 'react'
import PricingPlan from './PricingPlan'
import Footer from '../components/Footer'

const Pricing = () => {
  return (
   <div>
  <div className="container mt-5">
    <div className="text-center">
    </div>
    <div className="tab-content wow fadeIn" style={{visibility: 'visible', animationName: 'fadeIn'}}>
      <div role="tabpanel" className="tab-pane fade show active" id="yearly">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4 mb-30">
            <div className="price-item text-center">
              <div className="price-top">
                <h4>Personal</h4>
                <h2 className="mb-0"><sup>$</sup>10</h2>
                <span className="text-capitalize">per month</span>
              </div>
              <div className="price-content">
                <ul className="border-bottom mb-30 mt-md-4 pb-3 text-left">
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Eget erovtiu faucid</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Cras justo odio</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Morbi leo risus</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Porta consectetur ac</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span> Vestibulum at eros</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Adipisci atque beatae</span>
                  </li>
                </ul>
                <a href="#" className="btn btn-custom">Select</a>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 mb-30">
            <div className="price-item text-center popular">
              <div className="price-top">
                <h4>Professional</h4>
                <h2 className="mb-0"><sup>$</sup>12</h2>
                <span className="text-capitalize">per month</span>
              </div>
              <div className="price-content">
                <ul className="border-bottom mb-30 mt-md-4 pb-3 text-left">
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Eget erovtiu faucid</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Cras justo odio</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Morbi leo risus</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Porta consectetur ac</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span> Vestibulum at eros</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Adipisci atque beatae</span>
                  </li>
                </ul>
                <a href="#" className="btn btn-custom btn-light">Select</a>
              </div>
            </div>
          </div>
          
          <div className="col-md-6 col-lg-4 mb-30">
            <div className="price-item text-center">
              <div className="price-top">
                <h4>Performance</h4>
                <h2 className="mb-0"><sup>$</sup>26</h2>
                <span className="text-capitalize">per month</span>
              </div>
              <div className="price-content">
                <ul className="border-bottom mb-30 mt-md-4 pb-3 text-left">
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Eget erovtiu faucid</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Cras justo odio</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Morbi leo risus</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Porta consectetur ac</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span> Vestibulum at eros</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Adipisci atque beatae</span>
                  </li>
                </ul>
                <a href="#" className="btn btn-custom">Select</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div role="tabpanel" className="tab-pane fade" id="monthly">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4 mb-30">
            <div className="price-item text-center">
              <div className="price-top">
                <h4>Personal</h4>
                <h2 className="mb-0"><sup>$</sup>29</h2>
                <span className="text-capitalize">per month</span>
              </div>
              <div className="price-content">
                <ul className="border-bottom mb-30 mt-md-4 pb-3 text-left">
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Eget erovtiu faucid</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Cras justo odio</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Morbi leo risus</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Porta consectetur ac</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span> Vestibulum at eros</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Adipisci atque beatae</span>
                  </li>
                </ul>
                <a href="#" className="btn btn-custom">Select</a>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 mb-30">
            <div className="price-item text-center popular">
              <div className="price-top">
                <h4>Business</h4>
                <h2 className="mb-0"><sup>$</sup>59</h2>
                <span className="text-capitalize">per month</span>
              </div>
              <div className="price-content">
                <ul className="border-bottom mb-30 mt-md-4 pb-3 text-left">
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Eget erovtiu faucid</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Cras justo odio</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Morbi leo risus</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Porta consectetur ac</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span> Vestibulum at eros</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Adipisci atque beatae</span>
                  </li>
                </ul>
                <a href="#" className="btn btn-custom btn-light">Select</a>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 mb-30">
            <div className="price-item text-center">
              <div className="price-top">
                <h4>Enterprise</h4>
                <h2 className="mb-0"><sup>$</sup>99</h2>
                <span className="text-capitalize">per month</span>
              </div>
              <div className="price-content">
                <ul className="border-bottom mb-30 mt-md-4 pb-3 text-left">
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Eget erovtiu faucid</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Cras justo odio</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-check mr-2" />
                    <span className="c-black">Morbi leo risus</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Porta consectetur ac</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span> Vestibulum at eros</span>
                  </li>
                  <li>
                    <i className="zmdi zmdi-close mr-2" />
                    <span>Adipisci atque beatae</span>
                  </li>
                </ul>
                <a href="#" className="btn btn-custom">Select</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <PricingPlan/>

  <Footer/>
</div>

  )
}

export default Pricing
