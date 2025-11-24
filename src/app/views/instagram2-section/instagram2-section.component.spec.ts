import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Instagram2SectionComponent } from './instagram2-section.component';

describe('Instagram2SectionComponent', () => {
  let component: Instagram2SectionComponent;
  let fixture: ComponentFixture<Instagram2SectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Instagram2SectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Instagram2SectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
