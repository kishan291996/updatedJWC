import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { WebsiteNotificationComponent } from './website-notification.component';

describe('WebsiteNotificationComponent', () => {
  let component: WebsiteNotificationComponent;
  let fixture: ComponentFixture<WebsiteNotificationComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ WebsiteNotificationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WebsiteNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
