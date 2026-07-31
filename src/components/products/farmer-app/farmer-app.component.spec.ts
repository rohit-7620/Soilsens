import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FarmerAppComponent } from './farmer-app.component';

describe('FarmerAppComponent', () => {
  let component: FarmerAppComponent;
  let fixture: ComponentFixture<FarmerAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FarmerAppComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FarmerAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
