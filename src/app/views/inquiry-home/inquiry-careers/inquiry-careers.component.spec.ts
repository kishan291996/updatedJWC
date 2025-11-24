import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { InquiryCareersComponent } from './inquiry-careers.component';

describe('InquiryCareersComponent', () => {
  let component: InquiryCareersComponent;
  let fixture: ComponentFixture<InquiryCareersComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ InquiryCareersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InquiryCareersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
