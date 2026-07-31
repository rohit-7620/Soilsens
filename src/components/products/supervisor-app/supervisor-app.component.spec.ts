import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupervisorAppComponent } from './supervisor-app.component';

describe('SupervisorAppComponent', () => {
  let component: SupervisorAppComponent;
  let fixture: ComponentFixture<SupervisorAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SupervisorAppComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupervisorAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
