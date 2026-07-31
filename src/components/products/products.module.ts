import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmSensorComponent } from './sm-sensor/sm-sensor.component';
import { ProductsRoutingModule } from './products-routing.module';
import { StationComponent } from './station/station.component';
import { WeatherStationComponent } from './weather-station/weather-station.component';
import { GoSensorsComponent } from './go-sensors/go-sensors.component';
import { SdSensorsComponent } from './sd-sensors/sd-sensors.component';
import { NutrisensComponent } from './nutrisens/nutrisens.component';
import { FutureProductsComponent } from './future-products/future-products.component';
import { NgbCarouselModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FarmerAppComponent } from './farmer-app/farmer-app.component';
import { SupervisorAppComponent } from './supervisor-app/supervisor-app.component';



@NgModule({
  declarations: [
    SmSensorComponent,
    StationComponent,
    WeatherStationComponent,
    GoSensorsComponent,
    SdSensorsComponent,
    NutrisensComponent,
    FutureProductsComponent,
    FarmerAppComponent,
    SupervisorAppComponent
  ],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    NgbModule,
    NgbCarouselModule,
  ]
})
export class ProductsModule { }
