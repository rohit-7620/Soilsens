import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { NgbCarousel, NgbSlideEvent, NgbSlideEventSource } from '@ng-bootstrap/ng-bootstrap';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

declare var jQuery: any;

@Component({
  selector: 'app-success',
  templateUrl: './success.component.html',
  styleUrls: ['./success.component.css']
})
export class SuccessComponent implements AfterViewInit {

  @ViewChild('carousel', { static: true })
  carousel!: NgbCarousel;

  testimonial = [{
    content: "I am very happy with the Soilsens system. It helps us to get the data very quickly and efficiently which is very crucial for our time sensitive process where we have to decide how much fertilizer we have to put in certain areas.",
    name: "Dr Shekib Ahmed",
    subtitle: "FastTrack Tea Estate, Assam",
  },{
    content: "ACIC IIT (ISM) Foundation has been benefitted by this instrument. The results from the devices are robust, reproducible and reliable. The device cost is reliable and their customer support is also great. We are looking forward more useful device for agriculture support in future.",
    name: "Dr K Ananth Krishnan",
    subtitle: "ACIC IIT (ISM) Foundation, Dhanbad",
  },{
    content: "We used “NutriSensXTM Soil Glucometer” developed by Soilsens Mumbai. The device is good and have great potential to guide soil nutrient status. It is cost effective and quick. It’s accuracy is also good.However, for effective utilisation, the interpretation guidelines has to also made available along with instrument.",
    name: "Dr. Bal Krishna",
    subtitle: "Sr Soil Scientist, Jain Irrigation",
  },{
    content: "NutriSensXTM is a portable device and easy to handle and delivers a result of soil health parameters in terms of minutes when compared to conventional soil testing mechanisms. The uniqueness is they use electrochemical method rather than conventional spectroscopic testing where the soil sample preparation is simple when compared to wet spectroscopic method. It can be used by any normal person as it doesn't require a prerequisite knowledge of chemistry.",
    name: "Sanjeev, New Business Development",
    subtitle: "Murata Electronics (India) Private Limited",
  },{
    content: `NutriSensXTM soil testing kit is easy to use, manage and provide accurate results. Any layman can use this technology for the betterment of soil. This equipment is useful for FPO to generate income as well as to support farmers to understand their soil condition in front of them in a few minutes. Govt. should introduce such technologies for improving the soil condition within a minimum cost.`,
    name: "Rakhi Somkuwar",
    subtitle: "Program Manager, Bajaj Foundation SIkar",
  },{
    content:`The machine is quite easy to handle, and portability allow to perform Soil Tests at Farmers field. Soil testing is very important for Integrated Nutrient Management approach, as time availability between seasons varies like Kharif provides 60 days and Rabi has only 25 days between harvest of standing crop and sowing of next crop. This innovative solution has helped us perform tests at Farmers field and advise them for balanced nutrition, for basal, top dressing and organic, well before planting or sowing season.`,
    name:"Dr. Shavinder Kumar",
    subtitle:"Head, Agronomy, Krish-e (FaaS), Mahindra Group."
  }];

  paused = false;
  unpauseOnArrow = false;
  pauseOnIndicator = false;
  pauseOnHover = true;
  pauseOnFocus = true;

  // 👇 YouTube video URL setup
  videoId = 'HPNKBrvgEKo';
  safeVideoUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.videoId}`
    );
  }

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

  ngAfterViewInit() { }

}
