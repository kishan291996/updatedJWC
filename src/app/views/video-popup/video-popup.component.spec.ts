import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { VideoPopupComponent } from './video-popup.component';

describe('VideoPopupComponent', () => {
  let component: VideoPopupComponent;
  let fixture: ComponentFixture<VideoPopupComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ VideoPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VideoPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
