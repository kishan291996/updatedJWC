import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { InquiryThankYouComponent } from './inquiry-thank-you.component';

describe('InquiryThankYouComponent', () => {
  let component: InquiryThankYouComponent;
  let fixture: ComponentFixture<InquiryThankYouComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ InquiryThankYouComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InquiryThankYouComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
