import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdoptionProcessComponent } from './adoption-process.component';

describe('AdoptionProcessComponent', () => {
  let component: AdoptionProcessComponent;
  let fixture: ComponentFixture<AdoptionProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdoptionProcessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdoptionProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
