import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NutriSensX<sup>TM</sup>Component } from './NutriSensX<sup>TM</sup>.component';

describe('NutriSensX<sup>TM</sup>Component', () => {
  let component: NutriSensX<sup>TM</sup>Component;
  let fixture: ComponentFixture<NutriSensX<sup>TM</sup>Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NutriSensX<sup>TM</sup>Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NutriSensX<sup>TM</sup>Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
