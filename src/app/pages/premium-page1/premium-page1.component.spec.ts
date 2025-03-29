import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumPage1Component } from './premium-page1.component';

describe('PremiumPage1Component', () => {
  let component: PremiumPage1Component;
  let fixture: ComponentFixture<PremiumPage1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PremiumPage1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumPage1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
