import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmSensorComponent } from './sm-sensor.component';

describe('SmSensorComponent', () => {
  let component: SmSensorComponent;
  let fixture: ComponentFixture<SmSensorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmSensorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmSensorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
