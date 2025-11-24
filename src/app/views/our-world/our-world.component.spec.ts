import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { OurWorldComponent } from './our-world.component';

describe('OurWorldComponent', () => {
  let component: OurWorldComponent;
  let fixture: ComponentFixture<OurWorldComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ OurWorldComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OurWorldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
