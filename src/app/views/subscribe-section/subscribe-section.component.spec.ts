import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SubscribeSectionComponent } from './subscribe-section.component';

describe('SubscribeSectionComponent', () => {
  let component: SubscribeSectionComponent;
  let fixture: ComponentFixture<SubscribeSectionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SubscribeSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscribeSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
