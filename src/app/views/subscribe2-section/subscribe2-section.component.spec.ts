import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { Subscribe2Component } from './subscribe2-section.component';

describe('Subscribe2Component', () => {
  let component: Subscribe2Component;
  let fixture: ComponentFixture<Subscribe2Component>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ Subscribe2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Subscribe2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
