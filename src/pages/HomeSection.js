import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Aos from 'aos'
import 'aos/dist/aos.css'

const HomeSection = () => {
 
  useEffect(() => {

    Aos.init({ duration: 1000 });

  }, [])


  return (
    <div className='container-fluid'>
      <h1 className='heading' data-aos="zoom-in">Get started with our powerful free <br/> website builder.</h1>

        <button className='sectionBtn btn btn-outline-dark mt-5 fw-bold text-black btn-lg'  data-aos="zoom-in">Create Your Website</button>
    
      <div id="carouselExampleInterval" className="carousel slide"data-aos="zoom-in-down" data-bs-ride="carousel">
  <div className="carousel-inner sliderImg">
    <div className="carousel-item  active" data-bs-interval={10000}>
      <img src="https://cdn.pixabay.com/photo/2020/07/08/04/12/work-5382501_1280.jpg" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item" data-bs-interval={2000}>
      <img src="https://cdn.pixabay.com/photo/2018/02/08/10/22/desk-3139127_1280.jpg" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="https://cdn.pixabay.com/photo/2017/11/27/21/31/computer-2982270_1280.jpg" className="d-block w-100" alt="..." />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>



   


    </div>
  )
}

export default HomeSection
