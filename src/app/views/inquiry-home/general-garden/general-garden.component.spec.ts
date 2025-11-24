import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GeneralGardenComponent } from './general-garden.component';

describe('GeneralGardenComponent', () => {
  let component: GeneralGardenComponent;
  let fixture: ComponentFixture<GeneralGardenComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GeneralGardenComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GeneralGardenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
