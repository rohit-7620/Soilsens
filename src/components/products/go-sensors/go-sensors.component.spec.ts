import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoSensorsComponent } from './go-sensors.component';

describe('GoSensorsComponent', () => {
  let component: GoSensorsComponent;
  let fixture: ComponentFixture<GoSensorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GoSensorsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoSensorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
