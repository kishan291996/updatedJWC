import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GeneralJwcComponent } from './general-jwc.component';

describe('GeneralJwcComponent', () => {
  let component: GeneralJwcComponent;
  let fixture: ComponentFixture<GeneralJwcComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GeneralJwcComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GeneralJwcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
