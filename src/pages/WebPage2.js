import React from 'react'
import Footer from '../components/Footer'

const WebPage2 = () => {
  return (
    <div className='container'>
        <div className='row buildingArea'>
            <p className='webtext' data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-delay="100" data-aos-offset="0">Website Builder</p>
            <h3 className='text-center newTxt' data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-delay="100" data-aos-offset="0">Building a website has never been easier</h3>
            <p className='text-center simpleTxt' data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-delay="100" data-aos-offset="0">The freedom to build a website limited only by your imagination. All the tools you need to create a site that’s unique to you without any technical expertise.</p>

            <div className='col-lg-3 col-md-3 col-sm-12 textBox' data-aos="fade-up">
                <hr/>
                <h6>Drag & Drop Builder</h6>
                <p className='text-center'>Create the perfect site <br/> with powerful tools</p>
                

                <hr/>
                <h6>Drag & Drop Builder</h6>
                <p className='text-center'>Show off your brand and <br/> personal style with unique <br/> fonts</p>
                

                <hr/>
                <h6>Custom Fonts</h6>
                <p className='text-center'>Stand out with advanced <br/> animation effects</p>
                
            </div>
            <div className='col-lg-6 col-md-6 col-sm-12 img2Web '>
                <img src='https://cdn2.editmysite.com/images/landing-pages/global/websites/builder/mac.jpg' width={550} height={550}/>
            </div>
            <div className='col-lg-3 col-md-3 col-sm-12 text-left textBox' data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">
                <hr/>
                <h6>Video Backgrounds</h6>
                <p>Dynamic design element <br/> that keeps visitors coming <br/> back</p>
                
                <hr/>
                <h6>Site Search</h6>
                <p>Help visitors find the right <br/> information quickly</p>
                

                <hr/>
                <h6>Video & Audio</h6>
                <p>Display your videos with <br/> stunning clarity</p>
                
            </div>
        
        <div className='mt-5 d-flex ' id='tradingImage'>
            <div className='col-lg-6 col-md-6 col-sm-12 newTxt1'>
                <p>Integrated Analytics</p>
                <h2 className='text-left web2Txt'>All the data you need to run <br/> your website like an expert</h2>
                <p>The freedom to build a website limited only by your imagination. All the tools you need to create a site that’s unique to you without any technical expertise.</p>
            </div>
            <div className='col-lg-6 col-md-6 tradeImg'>
                <img src='https://cdn2.editmysite.com/images/landing-pages/global/online-store/manage/chart.jpg?' width={650} height={700}/>
            </div>
        </div>
        
        </div>

        <div className='row innerImage'>
            <div className='col-lg-4 col-md-4 col-sm-4'>
                <i className="fa-solid fa-server"></i>
                <h6 className='hostText'>hosting</h6>
                <p>Enjoy exceptional site speed and reliability with Weebly’s free website hosting service. Best part? You don’t have to do anything, it’s free.</p>
            </div>
            <div className='col-lg-4 col-md-4 col-sm-4'>
                <i className="fas fa-user-check"></i>
                <h6 className='hostText'>SSL Security</h6>
                <p>One-click SSL certificates, DDoS Mitigation and a support team available 24/7 to keep your site safe.</p>
            </div>
            <div className='col-lg-4 col-md-4 col-sm-4'>
                <i class="fa-solid fa-globe"></i>
                <h6 className='hostText'>Domain Management</h6>
                <p>Buy a domain directly from Weebly. Manage your website and domain all in one dashboard. Already have one? Domain transfer is easy.</p>
            </div>
        </div>


{/* Box Content  */}


        <div className='row mt-5'>
        <div className='d-flex secondSection'>
            <div className='col-xl-6 col-lg-6 col-md-6  newTxt2'>
                <p>Email Marketing</p>
                <h2 className='text-left'>Build newsletters, abandoned cart emails and custom lifecycle marketing programs.</h2>
            </div>
            <div className='col-xl-6 col-lg-6 col-md-6  menImage'>
                <img src='https://cdn2.editmysite.com/images/landing-pages/global/websites/marketing/email-marketing.jpg' width={650} height={700}/>
            </div>
        </div>

        <div className='d-flex midSection'>
        <div className='col-lg-6 col-md-6 seoImg mt-3 '>
                <img src='https://cdn2.editmysite.com/images/landing-pages/global/websites/marketing/digital-marketing.jpg' width={650} height={700}/>
        </div>
            <div className='col-lg-6 col-md-6 newTxt1 mt-5'>
                <p>Digital Marketing</p>
                <h2 className='text-left web2Txt'>Drive traffic to your site with integrated social media marketing, SEO tools and AdWords credit.</h2>
            </div>
            
        </div>




        <div className='d-flex lastSection'>
            <div className='col-lg-6 col-md-6 mt-5'>
                <p>Email Marketing</p>
                <h2 className='text-left web2Txt'>Build newsletters, abandoned cart emails and custom lifecycle marketing programs.</h2>
            </div>
            <div className='col-lg-6 col-md-6 menImage1  menImage'>
                <img src='https://cdn2.editmysite.com/images/landing-pages/global/websites/marketing/blogging.jpg' width={650} height={700}/>
            </div>
        </div>


        </div>

       
        <div className='row laptopArea mt-5'>
            <h6>Web Community</h6>
            <h1>You don’t have to go it alone.</h1>
            <p>24/7 email & chat support, new help content published weekly <br/> and an exclusive Weebly Community are all waiting to back up your big ideas.</p>
        </div>

    
    
    </div>

  )
}

export default WebPage2
