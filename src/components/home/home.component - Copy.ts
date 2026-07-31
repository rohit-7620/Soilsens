import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { NgbCarousel, NgbSlideEvent, NgbSlideEventSource } from '@ng-bootstrap/ng-bootstrap';
// import * as $ from 'jquery';
declare var jQuery: any;


@Component(
  {
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
}
)
export class HomeComponent implements AfterViewInit {

  @ViewChild('carousel', { static: true })
  carousel!: NgbCarousel;

  showOfferPopup = false;

  imageUrls = [`/assets/images/slides/slide1.jpg`,
    `/assets/images/slides/slide2.jpg`,
    `/assets/images/slides/slide3.jpg`,
    `/assets/images/slides/slide4.jpg`,
    `/assets/images/slides/slide6.jpg`,
    `/assets/images/slides/slide7.jpg`];

    productImages: Array<object> = [{
      image: 'assets/img/sensor.jpg',
      thumbImage: 'assets/img/sensor.jpg',
      // thumbImage: 'assets/img/slider/1_min.jpeg',
      alt: 'SM-Sensor',
      title: 'Soilsens SM-Sensor'
  }, {
      image: 'assets/img/station.jpg', // Support base64 image
      thumbImage: 'assets/img/station.jpg', // Support base64 image
      // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
      title: 'Soilsens TerraStation<sup>TM</sup>', //Optional: You can use this key if want to show image with title
      alt: 'Soilsens Station', //Optional: You can use this key if want to show image with alt
      order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
  }
  , {
    image: 'assets/img/weather_station.jpg', // Support base64 image
    thumbImage: 'assets/img/weather_station.jpg', // Support base64 image
    // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
    title: 'Soilsens Weather Station', //Optional: You can use this key if want to show image with title
    alt: 'Soilsens Weather Station', //Optional: You can use this key if want to show image with alt
    order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
}
  , {
    image: 'assets/img/GO.jpg', // Support base64 image
    thumbImage: 'assets/img/GO.jpg', // Support base64 image
    // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
    title: 'Soilsens TerraPort<sup>TM</sup>', //Optional: You can use this key if want to show image with title
    alt: 'Soilsens TerraPort<sup>TM</sup>', //Optional: You can use this key if want to show image with alt
    order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
}
  , {
    image: 'assets/img/SD.jpg', // Support base64 image
    thumbImage: 'assets/img/SD.jpg', // Support base64 image
    // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
    title: 'Soilsens SD', //Optional: You can use this key if want to show image with title
    alt: 'Soilsens SD', //Optional: You can use this key if want to show image with alt
    order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
} , {
    image: 'assets/img/dash2.jpg', // Support base64 image
    thumbImage: 'assets/img/dash2.jpg', // Support base64 image
    // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
    title: 'Dashboard', //Optional: You can use this key if want to show image with title
    alt: 'Dashboard', //Optional: You can use this key if want to show image with alt
    order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
}, {
    image: 'assets/img/dash3.jpg', // Support base64 image
    thumbImage: 'assets/img/dash3.jpg', // Support base64 image
    // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
    title: 'Dashboard', //Optional: You can use this key if want to show image with title
    alt: 'Dashboard', //Optional: You can use this key if want to show image with alt
    order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
}, {
    image: 'assets/img/dash4.jpg', // Support base64 image
    thumbImage: 'assets/img/dash4.jpg', // Support base64 image
    // thumbImage: '.../iOe/xHHf4nf8AE75h3j1x64ZmZ//Z==', // Support base64 image
    title: 'Dashboard', //Optional: You can use this key if want to show image with title
    alt: 'Dashboard', //Optional: You can use this key if want to show image with alt
    order: 1 //Optional: if you pass this key then slider images will be arrange according @input: slideOrderType
}
];

clientImages: Array<object> = [{
  image: 'assets/img/mahindra.jpg',
  thumbImage: 'assets/img/mahindra.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/iior.jpg',
  thumbImage: 'assets/img/iior.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/iitb.jpg',
  thumbImage: 'assets/img/iitb.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/iitmandi.jpg',
  thumbImage: 'assets/img/iitmandi.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/coromandel.jpg',
  thumbImage: 'assets/img/coromandel.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/icar.jpg',
  thumbImage: 'assets/img/icar.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/afarm.jpg',
  thumbImage: 'assets/img/afarm.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/advanta.jpg',
  thumbImage: 'assets/img/advanta.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/upl.jpg',
  thumbImage: 'assets/img/upl.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},
];

collaborationImages = [{
  image: 'assets/img/agrostar.jpg',
  thumbImage: 'assets/img/agrostar.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/iari.jpg',
  thumbImage: 'assets/img/iari.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/pjtsau.jpg',
  thumbImage: 'assets/img/pjtsau.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/sdau.jpg',
  thumbImage: 'assets/img/sdau.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/carah.jpg',
  thumbImage: 'assets/img/carah.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/msme.jpg',
  thumbImage: 'assets/img/msme.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/empower.jpg',
  thumbImage: 'assets/img/empower.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/sula.jpg',
  thumbImage: 'assets/img/sula.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/agrometrics.jpg',
  thumbImage: 'assets/img/agrometrics.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/go4fresh.jpg',
  thumbImage: 'assets/img/go4fresh.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/essar.jpg',
  thumbImage: 'assets/img/essar.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},
];

incubationFundingSupportImages: Array<object> = [{
  image: 'assets/images/support/birac.jpg',
  thumbImage: 'assets/images/support/birac.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/images/support/millennium.jpg',
  thumbImage: 'assets/images/support/millennium.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/images/support/meit.jpg',
  thumbImage: 'assets/images/support/meit.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/images/support/dst.jpg',
  thumbImage: 'assets/images/support/dst.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/images/support/unltd.jpg',
  thumbImage: 'assets/images/support/unltd.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/images/support/mabif.jpg',
  thumbImage: 'assets/images/support/mabif.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},
];

testimonial = [{
  content: "SoilSens (Terra) Station is easy to use, accurate, practical, affordable and very useful.The use of this system will help the farmers to save water and improve the yield. I believe that this technology is disruptive and can create a huge social impact in agricultural community across India. 22%-25% of saving in water. Also consumption of electricity is reduced. Proximal Soilsens is knowledgeable, supportive and helpful.",
  name: "R.P Gajibhiye",
  subtitle: "College of Agriculture - Nagpur",
},{
  content: "Soil Testing Machine NutriSensX<sup>TM</sup>, which is provided by SoilSens, is helping our farmers immensely. We consulted our agronomist and found the results accurate. Their instant advisory based on soil test results is helping our farmers reduce their input costs and improve their land. We are grateful to SoilSens for their innovation.",
  name: "Fr. George D’abreo (Director)",
  subtitle: "Bosco Gramin Vikas Kendra - Kedgaon, Ahmednagar",
},{
  content: `We are very happy with the SoilSens systems (NutriSensX<sup>TM</sup>), it helps us get the data very quickly and efficiently, which is very crucial for our time-sensitive process where we have to decide the fertilizer doses in certain areas.`,
  name: "Shekib Ahmed",
  subtitle: "Kolibar Tea Estate - Assam",
},{
  content: `Vigour agronomists used the SoilSens kit (NutriSensX<sup>TM</sup>) for village level soil testing. It is easy to use. With the soil test readings, Vigour agronomists can give site-specific fertilizer recommendations. Farmers and our dealers are happy with this soil test. The training and support by Mr Tushar Hande of SoilSens was really good. We will continue to use SoilSens devices in the future.`,
  name: "Nilesh Vasekar, Agronomist and plant nutrition expert",
  subtitle: "Vigour Agritech Solutions Pvt Ltd",
},{
  content: `I have had my soil testing done by Rahul sir from SoilSens. He did the soil testing at my farm and gave the report that exactly prescribed the fertilizer dose for my crop. I saved 25% in the input cost and recommend that other farmers use this technology and benefit from instant soil testing using SoilSens device.`,
  name: "Mr. Navnath Shantaram Nathe",
  subtitle: "Wheat farmer, Pade, Dindori, Nashik",
},{
  content: `Using SoilSens has been incredibly beneficial for my vineyard. The instant soil data during the fruiting stage helped me identify a potassium deficiency, allowing me to apply potash immediately. This timely action resulted in a significantly better grape yield. If I had waited or missed this, it would have severely impacted my income. I highly recommend SoilSens to all farmers looking to improve their crop management and profitability.`,
  name: "Mr. Chetan Dattatrya Deshmukh",
  subtitle: "Rajapur, Dindori Tehsil, Nasik",
},{
  content: `Our government is working on precision farming. Earlier, we used to send soil samples to the lab, which used to cost us $30 to $40 and used to take 2 to 3 weeks to get the result back. With SoilSens (NutriSensX<sup>TM</sup>) we get the results in real-time and much cheaper. e are now working with them to generate fertilizer recommendations specifically for our farmers based on our local conditions.`,
  name: "Fauzlin",
  subtitle: "Agriculture Analyst at Dayatani Inc (Indonesia)",
},{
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
    // Show popup after 2 seconds when component loads
    setTimeout(() => {
      this.showOfferPopup = true;
    }, 2000);
  }

  closeOfferPopup() {
    this.showOfferPopup = false;
  }

  openOfferPopup() {
    this.showOfferPopup = true;
  }
}
