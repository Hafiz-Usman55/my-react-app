import React, { useEffect } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'


const Section = () => {

  
  useEffect(() => {

    Aos.init({ duration: 1000 });

  }, [])

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-lg-12'>
            <h2 className='sectionTxt' data-aos="zoom-in">Build a free website that <br/> grows with your business.</h2>

<p className='mt-3 sectionPara text-center' data-aos="zoom-in">Get access to customizable webpage designs and useful tools to <br/> build your website and grow your ideal business. Easily build a free <br/> website to help you get discovered and grow your customer base in <br/> style. Start today with our powerful free website builder.</p>

<img src='/images/sectionImg.jpg' alt='' className='mt-5' id='imgSection' width={1000} height={300}/>

<h2 className='sectionTxt'  data-aos="zoom-in">Freedom to sell anytime, <br/> anywhere with WebGenius Tech</h2>

<p className='mt-3 sectionPara text-center' data-aos="zoom-in">Weebly is now a part of the Square product suite. This means never missing a sale and letting  <br/>your customers pay how they want to. Whether it's at a pop-up shop or your own online <br/> store, Square takes care of your payments for you, so you can focus on your business.</p>

<img src='https://cdn2.editmysite.com/images/landing-pages/global/home-com-forward/square-and-weebly/store-front-1680.webp' className='mt-5' id='imgSec' width={1000} height={500} alt=''/>
<img src='https://cdn2.editmysite.com/images/landing-pages/global/home-com-forward/square-and-weebly/browser-1680.webp' className='innerImg' width={600} height={400}/>



<p className='innerTxt text-center'>It’s your business. You’ve got this.</p>

<h2 className='sectionTxt'>We’re here to guide you through <br/> common hurdles when you need it.</h2>

            </div>
        </div>
    {/* Slider Image */}

<div id="carouselExampleFade" className="carousel mt-5 slide carousel-fade" data-bs-ride="carousel">
  <div className="carousel-inner ">
    <div className="carousel-item active">
      <img src="https://cdn2.editmysite.com/images/landing-pages/global/home-com-forward/business-community/inspiration-center-1680.webp" className="d-block w-100" alt="..." />
      <p className='fw-bolder para-Txt text-center'>Check out our help blog and inspiration center for tips and advice <br/> that you can use right away.</p>
    </div>
    <div className="carousel-item">
      <img src="https://cdn2.editmysite.com/images/landing-pages/global/home-com-forward/business-community/makers-to-merchants-1680.webp" className="d-block w-100" alt="..." />
      <p className='fw-bolder para-Txt text-center'>Join our in-person events with a community of like minded <br/> enterprenurers to share, learn, and connect.</p>

    </div>
    <div className="carousel-item">
      <img src="https://cdn2.editmysite.com/images/landing-pages/global/home-com-forward/business-community/guides-1680.webp" className="d-block w-100" alt="..." />
      <p className='fw-bolder para-Txt text-center'>Get a jump-start on your bussiness and take advantage of expert <br/> how-tos, like professional product photography and branding.  </p>
    
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>

<hr className='mt-5'/>

<section className="pricing-section">
  <div className="container-fluid">
    <div className="row justify-content-md-center">
      <div className="col-xl-5 col-lg-6 ">
        <div className="section-title text-center title-ex1">
          <h2>Pricing List</h2>
          <p>Inventore cillum soluta inceptos eos platea, soluta class laoreet repellendus imperdiet optio.</p>
        </div>
      </div>
    </div>
    {/* Pricing Table starts */}
    <div className="row pricingTable">
      <div className="col-lg-4 col-md-6 col-sm-4">
        <div className="price-card ">
          <h2>Personal</h2>
          <p className='text-center mainTxtPrice'>The standard version</p>
          <p className="price text-center"><span>49</span> </p>
          <ul className="pricing-offers">
            <li>6 Domain Names</li>
            <li>8 E-Mail Address</li>
            <li>10GB Disk Space</li>
            <li>ly Bandwidth</li>
            <li>Powerful Admin Panel</li>
          </ul>
          <a href="#" className="btn btn-primary btn-mid">Buy Now</a>
        </div>
      </div>
      <div className="col-md-6 col-lg-4 col-sm-4">
        <div className="price-card featured">
          <h2>Student</h2>
          <p className='text-center mainTxtPrice'>Most popular choice</p>
          <p className="price text-center"><span>69</span> </p>
          <ul className="pricing-offers">
            <li>6 Domain Names</li>
            <li>8 E-Mail Address</li>
            <li>10GB Disk Space</li>
            <li>ly Bandwidth</li>
            <li>Powerful Admin Panel</li>
          </ul>
          <a href="#" className="btn btn-primary btn-mid">Buy Now</a>
        </div>
      </div>
      <div className="col-md-6 col-sm-4 col-lg-4 ">
        <div className="price-card ">
          <h2>Business</h2>
          <p className='text-center mainTxtPrice'>For the whole team</p>
          <p className="price text-center"><span>89</span> </p>
          <ul className="pricing-offers">
            <li>6 Domain Names</li>
            <li>8 E-Mail Address</li>
            <li>10GB Disk Space</li>
            <li>ly Bandwidth</li>
            <li>Powerful Admin Panel</li>
          </ul>
          <a href="#" className="btn btn-primary btn-mid">Buy Now</a>
        </div>
      </div>
    </div>
  </div>
</section>


<h2 className='sectionTxt'>Build your website, build your success</h2>
<p className=' para-Txt text-center'>From tech hurdles big and small to business growth tips, help from our <br/> Customer Success team is just an email, chat, or phone call away. Begin <br/>  with Weebly's free website builder and lean on us for help along the way.</p>

    
{/* Card Section */}


<div>
  <div className="card text-center dummyCard">
    <img src="https://cdn2.editmysite.com/images/landing-pages/global/home-com-forward/customer-success/customer-success-1680.webp" height={300} className="card-img-top" alt="..." />
  </div>
</div>


<h2 className='sectionTxt'>Grow your business, anytime, anywhere.</h2>
<button className='sectionBtn btn mt-3 mx-3 fw-bold btn-lg'>Get Started</button>






    </div>
  )
}

export default Section
