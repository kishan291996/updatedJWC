import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { OrganisersSpeakComponent } from './organisers-speak.component';

describe('OrganisersSpeakComponent', () => {
  let component: OrganisersSpeakComponent;
  let fixture: ComponentFixture<OrganisersSpeakComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ OrganisersSpeakComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OrganisersSpeakComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
