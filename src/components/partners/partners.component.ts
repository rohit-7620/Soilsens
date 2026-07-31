import { Component, ViewChild } from '@angular/core';
import { NgbCarousel, NgbSlideEvent, NgbSlideEventSource } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.css']
})
export class PartnersComponent {

  @ViewChild('carousel', { static: true })
  carousel!: NgbCarousel;

  partnerImages: Array<object> = [

  {
 // image: 'assets/img/incubation/AgroXL.png',
 // thumbImage: 'assets/img/incubation/AgroXL.png',
  image: 'assets/img/Partners/cultyvate.png',
  thumbImage: 'assets/img/Partners/cultyvate.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
 // image: 'assets/img/incubation/AgroXL.png',
 // thumbImage: 'assets/img/incubation/AgroXL.png',
  image: 'assets/img/Partners/DTE.png',
  thumbImage: 'assets/img/Partners/DTE.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
 image: 'assets/img/Partners/lila.png',
//  image: 'assets/img/incubation/Atal.png',
 // thumbImage: 'assets/img/incubation/Atal.png',
  thumbImage: 'assets/img/Partners/lila.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Partners/lynx_instruments_logo.jpeg',
  thumbImage: 'assets/img/Partners/lynx_instruments_logo.jpeg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Partners/simplify_agri.png',
  thumbImage: 'assets/img/Partners/simplify_agri.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Partners/sumato_globaltech_private_limited_logo.jpeg',
  thumbImage: 'assets/img/Partners/sumato_globaltech_private_limited_logo.jpeg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Partners/TRI-logo.png',
  thumbImage: 'assets/img/Partners/TRI-logo.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},
  /*{
    image: 'assets/img/product/coromandel.jpg',
    thumbImage: 'assets/img/product/coromandel.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }, {
    image: 'assets/img/product/afarm.jpg',
    thumbImage: 'assets/img/product/afarm.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }, {
    image: 'assets/img/product/carah.jpg',
    thumbImage: 'assets/img/product/carah.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }, {
    image: 'assets/img/product/croprigate.jpg',
    thumbImage: 'assets/img/product/croprigate.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }, {
    image: 'assets/img/product/autoaqua.jpg',
    thumbImage: 'assets/img/product/autoaqua.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }, {
    image: 'assets/img/product/agrometrics.jpg',
    thumbImage: 'assets/img/product/agrometrics.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }, {
    image: 'assets/img/product/micrograam.jpg',
    thumbImage: 'assets/img/product/micrograam.jpg',
    // thumbImage: 'assets/img/slider/1_min.jpeg',
    // alt: 'SM-Sensor',
    // title: 'Soilsens SM-Sensor'
  }*/
  ];

  testimonial = [{
    content: "SoilSens (Terra) Station is easy to use, accurate, practical, affordable and very useful.The use of this system will help the farmers to save water and improve the yield. I believe that this technology is disruptive and can create a huge social impact in agricultural community across India. 22%-25% of saving in water. Also consumption of electricity is reduced. Proximal Soilsens is knowledgeable, supportive and helpful.",
    name: "R.P Gajibhiye",
    subtitle: "College of Agriculture - Nagpur",
  }, {
    content: "Soil Testing Machine NutriSensX<sup>TM</sup>, which is provided by SoilSens, is helping our farmers immensely. We consulted our agronomist and found the results accurate. Their instant advisory based on soil test results is helping our farmers reduce their input costs and improve their land. We are grateful to SoilSens for their innovation.",
    name: "Fr. George D’abreo (Director)",
    subtitle: "Bosco Gramin Vikas Kendra - Kedgaon, Ahmednagar",
  }, {
    content: `We are very happy with the SoilSens systems (NutriSensX<sup>TM</sup>), it helps us get the data very quickly and efficiently, which is very crucial for our time-sensitive process where we have to decide the fertilizer doses in certain areas.`,
    name: "Shekib Ahmed",
    subtitle: "Kolibar Tea Estate - Assam",
  }, {
    content: `Vigour agronomists used the SoilSens kit (NutriSensX<sup>TM</sup>) for village level soil testing. It is easy to use. With the soil test readings, Vigour agronomists can give site-specific fertilizer recommendations. Farmers and our dealers are happy with this soil test. The training and support by Mr Tushar Hande of SoilSens was really good. We will continue to use SoilSens devices in the future.`,
    name: "Nilesh Vasekar, Agronomist and plant nutrition expert",
    subtitle: "Vigour Agritech Solutions Pvt Ltd",
  }, {
    content: `I have had my soil testing done by Rahul sir from SoilSens. He did the soil testing at my farm and gave the report that exactly prescribed the fertilizer dose for my crop. I saved 25% in the input cost and recommend that other farmers use this technology and benefit from instant soil testing using SoilSens device.`,
    name: "Mr. Navnath Shantaram Nathe",
    subtitle: "Wheat farmer, Pade, Dindori, Nashik",
  }, {
    content: `Using SoilSens has been incredibly beneficial for my vineyard. The instant soil data during the fruiting stage helped me identify a potassium deficiency, allowing me to apply potash immediately. This timely action resulted in a significantly better grape yield. If I had waited or missed this, it would have severely impacted my income. I highly recommend SoilSens to all farmers looking to improve their crop management and profitability.`,
    name: "Mr. Chetan Dattatrya Deshmukh",
    subtitle: "Rajapur, Dindori Tehsil, Nasik",
  }, {
    content: `Our government is working on precision farming. Earlier, we used to send soil samples to the lab, which used to cost us $30 to $40 and used to take 2 to 3 weeks to get the result back. With SoilSens (NutriSensX<sup>TM</sup>) we get the results in real-time and much cheaper. e are now working with them to generate fertilizer recommendations specifically for our farmers based on our local conditions.`,
    name: "Fauzlin",
    subtitle: "Agriculture Analyst at Dayatani Inc (Indonesia)",
  }, {
    content: `The SoilSens could measure soil moisture with a reliable accuracy in the field. Use od SoilSens under our evaluation led to a saving in irrigation water. Satisfactorily working in the field since 2016. a strong support team for timely maintanance and upgrade in field. We are poised to collaborate with Proximal Soilsens Technologies Pvt. Ltd. on implementing the technology at farmer's field levels`,
    name: "Dr. Amit Rastogi",
    subtitle: "Executive Vice President, Coromandel",
  }];

  paused = false;
  unpauseOnArrow = false;
  pauseOnIndicator = false;
  pauseOnHover = true;
  pauseOnFocus = true;

  togglePaused() {
    if (this.paused) {
      this.carousel.cycle();
    } else {
      this.carousel.pause();
    }
    this.paused = !this.paused;
  }

  onSlide(slideEvent: NgbSlideEvent) {
    if (
      this.unpauseOnArrow &&
      slideEvent.paused &&
      (slideEvent.source === NgbSlideEventSource.ARROW_LEFT || slideEvent.source === NgbSlideEventSource.ARROW_RIGHT)
    ) {
      this.togglePaused();
    }
    if (this.pauseOnIndicator && !slideEvent.paused && slideEvent.source === NgbSlideEventSource.INDICATOR) {
      this.togglePaused();
    }
  }

  ngAfterViewInit() {

  }

}
