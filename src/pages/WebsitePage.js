import React, { useEffect } from 'react'
import WebPage2 from './WebPage2'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Footer from '../components/Footer'

const WebsitePage = () => {

  useEffect(() => {

    Aos.init({ duration: 1000 });

  }, [])


  return (
    <div>
      <div className='container'>
        <div className='row'>
          <div className='col-lg-4 col-md-6 col-sm-12'>
            <div className='setBox' data-aos="fade-up" data-aos-duration="5000">
              <h1 className='webTxt'>Your idea matters. <br /> Make a website.</h1>
              <button className='btn webBtn  '><span>Get Started</span></button>
            </div>
          </div>
          <div className='col-lg-8 col-md-6 col-sm-12 mainBox' data-aos="fade-down-right" data-aos-duration="5000">
            <img src='/images/woman-removebg-preview.png' className='womenImg' />
            <img src='https://cdn2.editmysite.com/images/landing-pages/global/websites/header/site.jpg' className='webImg' />
          </div>

          <div className='innerSection d-flex'>
            <div className='col-lg-6 col-md-8 col-sm-6'  data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-delay="300" data-aos-offset="0">
              <p className='dummyTxt'>Website Theme</p>
              <h3>Thoughtful design in every <br /> theme</h3>
              <p>Beautiful themes created by top designers make <br /> your website look polished and professional on <br /> any device. Every theme is ready to launch <br /> immediately and is fully customizable.</p>
              <button className='btn webBtn btnWeb'>Explore Themes</button>

            </div>


            <div className='col-lg-6 col-md-3 col-sm-6 menImg'>
              <img src='https://cdn2.editmysite.com/images/landing-pages/global/websites/themes/ipad.png' width={500} height={500} />
            </div>
          </div>



        </div>
        <WebPage2 />

      </div>

    <Footer/>
    </div>
  )
}

export default WebsitePage
