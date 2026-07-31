import { CommonModule } from '@angular/common';
import { NgModule, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { AboutUsComponent } from './about-us/about-us.component';
import { CareerComponent } from './career/career.component';
import { CompanyRoutingModule } from './company-routing.module';
import { ContactComponent } from './contact/contact.component';
import { GalleryComponent } from './gallery/gallery.component';
import { MediaComponent } from './media/media.component';
import { OurTeamComponent } from './our-team/our-team.component';
import { PatentComponent } from './patent/patent.component';
import { ResearchDevelopmentComponent } from './research-development/research-development.component';
import { NgbCarousel, NgbModule, NgbSlideEvent, NgbSlideEventSource } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [
    AboutUsComponent,
    OurTeamComponent,
    MediaComponent,
    ContactComponent,
    GalleryComponent,
    ResearchDevelopmentComponent,
    PatentComponent,
    CareerComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CompanyRoutingModule,
    NgbModule
  ]
})
export class CompanyModule {
  
 }
