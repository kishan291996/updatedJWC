import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { VenueHireCecComponent } from './venue-hire-cec.component';

describe('VenueHireCecComponent', () => {
  let component: VenueHireCecComponent;
  let fixture: ComponentFixture<VenueHireCecComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ VenueHireCecComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VenueHireCecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
