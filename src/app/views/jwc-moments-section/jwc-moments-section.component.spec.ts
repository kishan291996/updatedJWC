import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { JwcMomentsSectionComponent } from './jwc-moments-section.component';

describe('JwcMomentsSectionComponent', () => {
  let component: JwcMomentsSectionComponent;
  let fixture: ComponentFixture<JwcMomentsSectionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ JwcMomentsSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JwcMomentsSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
