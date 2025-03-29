import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumPage2Component } from './premium-page2.component';

describe('PremiumPage2Component', () => {
  let component: PremiumPage2Component;
  let fixture: ComponentFixture<PremiumPage2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PremiumPage2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumPage2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
