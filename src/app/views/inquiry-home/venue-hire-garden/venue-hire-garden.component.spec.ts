import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { VenueHireGardenComponent } from './venue-hire-garden.component';

describe('VenueHireGardenComponent', () => {
  let component: VenueHireGardenComponent;
  let fixture: ComponentFixture<VenueHireGardenComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ VenueHireGardenComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VenueHireGardenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
