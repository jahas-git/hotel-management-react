import React from 'react'

function Footer() {
  return (
    <div><footer class="bg-dark text-light pt-5 pb-4">
  <div class="container">
    <div class="row">

      <div class="col-md-4">
        <h5 class="fw-bold mb-3">About Us</h5>
        <p>Mountain Haven offers a premium experience with breathtaking views, sophisticated rooms, and personalized services. Each room is designed to provide a sense of calm and luxury, making it your perfect home away from home. </p>
        <div class="d-flex gap-3">
          <a href="#"><i class="bi bi-facebook fs-4 text-light"></i></a>
          <a href="#"><i class="bi bi-twitter fs-4 text-light"></i></a>
          <a href="#"><i class="bi bi-instagram fs-4 text-light"></i></a>
        </div>
      </div>

      <div class="col-md-3">
        <h6 class="fw-bold mb-3">Explore</h6>
        <a href="#" class="d-block text-decoration-none text-light mb-1">Packages</a>
        <a href="#" class="d-block text-decoration-none text-light mb-1">Contact</a>
      </div>

      <div class="col-md-3">
        <h6 class="fw-bold mb-3">Our Place</h6>
        <a href="#" class="d-block text-decoration-none text-light mb-1">Our Menu</a>
        <a href="#" class="d-block text-decoration-none text-light mb-1">Why Us</a>
      </div>

      <div class="col-md-2">
        <h6 class="fw-bold mb-3">Listing Styles</h6>
        <a href="#" class="d-block text-decoration-none text-light mb-1">Room Styles</a>
        <a href="#" class="d-block text-decoration-none text-light mb-1">Blog</a>
      </div>

      
    </div>

    <div class="row mt-4 border-top pt-3 align-items-center">
      <div class="col-md-6">
        <a href="#" class="text-decoration-none text-light"><small>Privacy & Policy</small></a>
      </div>
      <div class="col-md-3 text-center">
        <small>Copyright. All right reserved.</small>
      </div>
      <div class="col-md-3 text-end">
      <span id="clock" class="text-light fw-bold"></span>
      

      </div>
    </div>
  </div>
</footer></div>
  )
}

export default Footer