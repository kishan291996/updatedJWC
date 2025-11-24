import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PlanBigEventComponent } from './plan-big-event.component';

describe('PlanBigEventComponent', () => {
  let component: PlanBigEventComponent;
  let fixture: ComponentFixture<PlanBigEventComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PlanBigEventComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanBigEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
