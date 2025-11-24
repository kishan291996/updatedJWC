import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { VenueDetailsShowcaseComponent } from './venue-details-showcase.component';

describe('VenueDetailsShowcaseComponent', () => {
  let component: VenueDetailsShowcaseComponent;
  let fixture: ComponentFixture<VenueDetailsShowcaseComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ VenueDetailsShowcaseComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VenueDetailsShowcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
