import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FarmerAppComponent } from './farmer-app/farmer-app.component';
import { FutureProductsComponent } from './future-products/future-products.component';
import { GoSensorsComponent } from './go-sensors/go-sensors.component';
import { NutrisensComponent } from './nutrisens/nutrisens.component';
import { SdSensorsComponent } from './sd-sensors/sd-sensors.component';
import { SmSensorComponent } from './sm-sensor/sm-sensor.component';
import { StationComponent } from './station/station.component';
import { WeatherStationComponent } from './weather-station/weather-station.component';
import { SupervisorAppComponent } from './supervisor-app/supervisor-app.component';

const routes: Routes = [
  { path: 'sm-sensors', component: SmSensorComponent },
  { path: 'soilsens-station', component: StationComponent },
  { path: 'weather-station', component: WeatherStationComponent },
  { path: 'go-sensors', component: GoSensorsComponent },
  { path: 'sd-sensors', component: SdSensorsComponent },
  { path: 'nutrisens', component: NutrisensComponent },
  { path: 'future-products', component: FutureProductsComponent },
  { path: 'farmer-app', component: FarmerAppComponent },
  { path: 'supervisor-app', component: SupervisorAppComponent },
  { path: '', redirectTo: 'sm-sensors', pathMatch: 'full' },
  { path: '*', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { }
