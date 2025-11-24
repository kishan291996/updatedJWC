import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogisticsCecComponent } from './logistics-cec.component';

describe('LogisticsCecComponent', () => {
  let component: LogisticsCecComponent;
  let fixture: ComponentFixture<LogisticsCecComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LogisticsCecComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LogisticsCecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
