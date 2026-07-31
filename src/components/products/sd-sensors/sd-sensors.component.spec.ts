import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SdSensorsComponent } from './sd-sensors.component';

describe('SdSensorsComponent', () => {
  let component: SdSensorsComponent;
  let fixture: ComponentFixture<SdSensorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SdSensorsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SdSensorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
