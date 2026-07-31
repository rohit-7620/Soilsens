import { AfterViewInit, Component, ElementRef, ViewChild, OnInit, OnDestroy } from '@angular/core';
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




 // Slide data array
  slides = [
    { image: 'assets/img/products/Copy_of_NutrisensX.png', altText: 'NutriSensXr', title: 'NutriSensX', description: 'A portable, electrochemical soil nutrient analyzer that instantly measures N, P, K, Ca, Mn, Cu, Fe, Organic Carbon,Carbonate, pH, and EC right in the field.It helps farmers get precise fertilizer recommendations, reduce input costs, and improve soil health - without waiting for lab reports. Empowering science-based farming at every pincode in India' },
    { image: 'assets/img/products/Copy_of_Terraport.jpg', altText: 'TerraPort', title: 'TerraPort', description: 'A portable soil moisture and microclimate monitoring device designed for on-the-go use.It provides real-time insights on soil water levels, humidity, and temperature — helping optimize irrigation and conserve resources.Ideal for farmer groups, research projects, and water management programs.' },
    { image: 'assets/img/products/terrastation.png', altText: 'TerraStation', title: 'TerraStation', description: 'A fixed, multi-depth soil and weather monitoring station for continuous, long-term data collection.It measures soil moisture, temperature, rainfall, and microclimate parameters, enabling accurate irrigation planning and agri-research.Perfect for large farms, institutions, and carbon or climate projects.' },
    { image: 'assets/img/products/Copy_of_TerrastationLite.png', altText: 'TerraStation Lite', title: 'TerraStation Lite', description: 'A compact and affordable version of TerraStation, built for farmers and cooperatives. It monitors soil moisture and temperature at multiple depths to support water-saving irrigation practices. Simple to install, solar-powered, and ideal for precision agriculture and community farming networks.' },
    { image: 'assets/img/products/apps.jpg', altText: 'SoilSens Farmer App', title: 'SoilSens Farmer App', description: 'A user-friendly mobile platform that empowers farmers with instant soil insights, fertilizer recommendations, and irrigation advice directly from SoilSens devices. It displays easy-to-understand results in local languages, helping farmers make data-driven decisions on the field. Farmers can track soil health, monitor weather, and store past test results — all in one simple dashboard.' },
    { image: 'assets/img/products/apps2.jpg', altText: 'SoilSens AgriWise App', title: 'SoilSens AgriWise App', description: 'A professional data and analytics platform built for agribusinesses, NGOs, researchers, and government programs. It aggregates field data from multiple SoilSens devices (NutriSensX, TerraPort, TerraStation) to generate regional soil health maps, carbon insights, and MRV-ready datasets. With built-in dashboards, cloud storage, and AI-driven analytics, AgriWise enables large-scale decision-making and precision farming at scale.' },
    { image: 'assets/img/products/apps3.png', altText: 'Proximal Central', title: 'Proximal Central', description: '' },
   /* { image: 'assets/img/sensor.jpg', altText: 'SM-Sensor', title: 'Soilsens SM-Sensor', description: 'This is the first slide content with an image and text description.' },
    { image: 'assets/img/station.jpg', altText: 'Soilsens TerraStation', title: 'Soilsens TerraStation<sup>TM</sup>', description: 'This is the second slide content with its own image and text.' },
    { image: 'assets/img/weather_station.jpg', altText: 'Soilsens Weather Station', title: 'Soilsens Weather Station', description: 'This is the third slide content that appears after slide 2.' },
    { image: 'assets/img/GO.jpg', altText: 'Soilsens TerraPort<sup>TM</sup>', title: 'Soilsens TerraPort<sup>TM</sup>', description: '' },
    { image: 'assets/img/SD.jpg', altText: 'Soilsens SD', title: 'Soilsens SD', description: '' },
    { image: 'assets/img/dash2.jpg', altText: 'Dashboard', title: 'Dashboard', description: '' },
    { image: 'assets/img/dash3.jpg', altText: 'Dashboard', title: 'Dashboard', description: '' },
    { image: 'assets/img/dash4.jpg', altText: 'Dashboard', title: 'Dashboard', description: '' },
    { image: 'assets/img/dash4.jpg', altText: 'Dashboard', title: 'Dashboard', description: '' }*/
  ];



  current = 0;  // Track the current slide
  slideInterval: any;  // Store the interval ID for cleanup

  constructor() { }

  ngOnInit(): void {
    // Start the automatic slide transition when the component is initialized
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    // Clear the interval to avoid memory leaks when the component is destroyed
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  // Show a specific slide based on index
  showSlide(index: number): void {
    this.current = index;
  }

  // Move to the next slide in the array
  nextSlide(): void {
    this.current++;
    if (this.current >= this.slides.length) {
      this.current = 0;
    }
  }

  // Start the auto-slide functionality (move to the next slide every 4 seconds)
  startAutoSlide(): void {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000);  // 4 seconds interval
  }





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
      title: 'Soilsens TerraStationTM', //Optional: You can use this key if want to show image with title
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
    title: 'Soilsens TerraPortTM', //Optional: You can use this key if want to show image with title
    alt: 'Soilsens TerraPortTM', //Optional: You can use this key if want to show image with alt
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

clientImages: Array<object> = [
{
  image: 'assets/img/Clients/Global_clients/16.png',
  thumbImage: 'assets/img/Clients/Global_clients/16.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/Global_clients/25_.png',
  thumbImage: 'assets/img/Clients/Global_clients/25_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/Global_clients/26_.png',
  thumbImage: 'assets/img/Clients/Global_clients/26_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/Global_clients/27_.png',
  thumbImage: 'assets/img/Clients/Global_clients/27_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/1.png',
  thumbImage: 'assets/img/Clients/1.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/2.png',
  thumbImage: 'assets/img/Clients/2.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/3.png',
  thumbImage: 'assets/img/Clients/3.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/4.png',
  thumbImage: 'assets/img/Clients/4.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/5.png',
  thumbImage: 'assets/img/Clients/5.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/6.png',
  thumbImage: 'assets/img/Clients/6.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/7.png',
  thumbImage: 'assets/img/Clients/7.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/8.png',
  thumbImage: 'assets/img/Clients/8.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/9.png',
  thumbImage: 'assets/img/Clients/9.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/10.png',
  thumbImage: 'assets/img/Clients/10.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/11.png',
  thumbImage: 'assets/img/Clients/11.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},
{
  image: 'assets/img/Clients/12.png',
  thumbImage: 'assets/img/Clients/12.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/13.png',
  thumbImage: 'assets/img/Clients/13.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/15.png',
  thumbImage: 'assets/img/Clients/15.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/17.png',
  thumbImage: 'assets/img/Clients/17.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/18_.png',
  thumbImage: 'assets/img/Clients/18_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/19_.png',
  thumbImage: 'assets/img/Clients/19_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/20_.png',
  thumbImage: 'assets/img/Clients/20_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/21_.png',
  thumbImage: 'assets/img/Clients/21_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/22_.png',
  thumbImage: 'assets/img/Clients/22_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/23_.png',
  thumbImage: 'assets/img/Clients/23_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/Clients/24_.png',
  thumbImage: 'assets/img/Clients/24_.png',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},
];

collaborationImages = [{
 // image: 'assets/img/incubation/AgroXL.png',
 // thumbImage: 'assets/img/incubation/AgroXL.png',
  image: 'assets/img/agrostar.jpg',
  thumbImage: 'assets/img/agrostar.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
 image: 'assets/img/iari.jpg',
//  image: 'assets/img/incubation/Atal.png',
 // thumbImage: 'assets/img/incubation/Atal.png',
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




/*collaborationImages = [{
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
];*/


incubationFundingSupportImages: Array<object> = [{
 
image: 'assets/img/incubation/AgroXL.png',
thumbImage: 'assets/img/incubation/AgroXL.png',
 // image: 'assets/images/support/birac.jpg',
//  thumbImage: 'assets/images/support/birac.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
  image: 'assets/img/incubation/Atal_.png',
thumbImage: 'assets/img/incubation/Atal_.png',
//  image: 'assets/images/support/millennium.jpg',
//  thumbImage: 'assets/images/support/millennium.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
 
 image: 'assets/img/incubation/greenr_.png',
thumbImage: 'assets/img/incubation/greenr_.png',
 // image: 'assets/images/support/meit.jpg',
 // thumbImage: 'assets/images/support/meit.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{

 image: 'assets/img/incubation/icarnrcg_.png',
thumbImage: 'assets/img/incubation/icarnrcg_.png',

//  image: 'assets/images/support/dst.jpg',
//  thumbImage: 'assets/images/support/dst.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{

 image: 'assets/img/incubation/iit_.png',
thumbImage: 'assets/img/incubation/iit_.png',
//  image: 'assets/images/support/unltd.jpg',
//  thumbImage: 'assets/images/support/unltd.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
 image: 'assets/img/incubation/KM_.png',
thumbImage: 'assets/img/incubation/KM_.png',
//  image: 'assets/images/support/mabif.jpg',
//  thumbImage: 'assets/images/support/mabif.jpg',
  // thumbImage: 'assets/img/slider/1_min.jpeg',
  // alt: 'SM-Sensor',
  // title: 'Soilsens SM-Sensor'
},{
 image: 'assets/img/incubation/msins_.png',
thumbImage: 'assets/img/incubation/msins_.png',
},{
 image: 'assets/img/incubation/social_alpha.png',
thumbImage: 'assets/img/incubation/social_alpha.png',

},{
 image: 'assets/img/incubation/stpi_.png',
thumbImage: 'assets/img/incubation/stpi_.png',

},{
 image: 'assets/img/incubation/TiE_.png',
thumbImage: 'assets/img/incubation/TiE_.png',

},{
 image: 'assets/img/incubation/VC_.jpg',
thumbImage: 'assets/img/incubation/VC_.jpg',

},
];

testimonial = [{
  content: "SoilSens (Terra) Station is easy to use, accurate, practical, affordable and very useful.The use of this system will help the farmers to save water and improve the yield. I believe that this technology is disruptive and can create a huge social impact in agricultural community across India. 22%-25% of saving in water. Also consumption of electricity is reduced. Proximal Soilsens is knowledgeable, supportive and helpful.",
  name: "R.P Gajibhiye",
  subtitle: "College of Agriculture - Nagpur",
},{
  content: "Soil Testing Machine NutriSensXTM, which is provided by SoilSens, is helping our farmers immensely. We consulted our agronomist and found the results accurate. Their instant advisory based on soil test results is helping our farmers reduce their input costs and improve their land. We are grateful to SoilSens for their innovation.",
  name: "Fr. George D’abreo (Director)",
  subtitle: "Bosco Gramin Vikas Kendra - Kedgaon, Ahmednagar",
},{
  content: `We are very happy with the SoilSens systems (NutriSensXTM), it helps us get the data very quickly and efficiently, which is very crucial for our time-sensitive process where we have to decide the fertilizer doses in certain areas.`,
  name: "Shekib Ahmed",
  subtitle: "Kolibar Tea Estate - Assam",
},{
  content: `Vigour agronomists used the SoilSens kit (NutriSensXTM) for village level soil testing. It is easy to use. With the soil test readings, Vigour agronomists can give site-specific fertilizer recommendations. Farmers and our dealers are happy with this soil test. The training and support by Mr Tushar Hande of SoilSens was really good. We will continue to use SoilSens devices in the future.`,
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
  content: `Our government is working on precision farming. Earlier, we used to send soil samples to the lab, which used to cost us $30 to $40 and used to take 2 to 3 weeks to get the result back. With SoilSens (NutriSensXTM) we get the results in real-time and much cheaper. e are now working with them to generate fertilizer recommendations specifically for our farmers based on our local conditions.`,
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
