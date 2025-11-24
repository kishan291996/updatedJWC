import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GeneralCecComponent } from './general-cec.component';

describe('GeneralCecComponent', () => {
  let component: GeneralCecComponent;
  let fixture: ComponentFixture<GeneralCecComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GeneralCecComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GeneralCecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
