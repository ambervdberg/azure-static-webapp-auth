import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BannerComponent, BannerType } from './banner.component';
import { By } from '@angular/platform-browser';
import { ComponentRef, signal } from '@angular/core';

describe('BannerComponent', () => {
  let component: BannerComponent;
  let fixture: ComponentFixture<BannerComponent>;
  let componentRef: ComponentRef<BannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BannerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BannerComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the default maintenance alert message', () => {
    // Arrange
    fixture.detectChanges();
    const bannerElement = fixture.debugElement.query(By.css('.banner'));
    const textElement = fixture.debugElement.query(By.css('.banner-text'));

    // Act
    fixture.detectChanges();

    // Assert
    expect(bannerElement).toBeTruthy();
    expect(textElement).toBeTruthy();
    expect(textElement.nativeElement.textContent).toBe(
      'Maintenance Alert: The site is under maintenance.',
    );
    expect(bannerElement.nativeElement.classList.contains('maintenance')).toBe(
      true,
    );
  });

  it('should display custom message when provided', () => {
    // Arrange
    componentRef.setInput('message', 'Custom banner message.');
    fixture.detectChanges();

    // Act
    fixture.detectChanges();
    const textElement = fixture.debugElement.query(By.css('.banner-text'));

    // Assert
    expect(textElement.nativeElement.textContent).toBe(
      'Custom banner message.',
    );
  });

  const testCases = [
    { type: 'maintenance', className: 'maintenance' },
    { type: 'error', className: 'error' },
    { type: 'warning', className: 'warning' },
    { type: 'info', className: 'info' },
  ];

  testCases.forEach((testCase) => {
    it('should apply the correct CSS class based on banner type', () => {
      // Arrange
      componentRef.setInput('type', testCase.type);

      // Act
      fixture.detectChanges();

      const bannerElement = fixture.debugElement.query(By.css('.banner'));

      // Assert
      expect(
        bannerElement.nativeElement.classList.contains(testCase.className),
      ).toBe(true);
    });
  });
});
