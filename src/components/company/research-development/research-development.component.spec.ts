import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchDevelopmentComponent } from './research-development.component';

describe('ResearchDevelopmentComponent', () => {
  let component: ResearchDevelopmentComponent;
  let fixture: ComponentFixture<ResearchDevelopmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResearchDevelopmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResearchDevelopmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
