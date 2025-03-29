import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MaintenanceBannerComponent } from './maintenance-banner.component';
import { By } from '@angular/platform-browser';

describe('MaintenanceBannerComponent', () => {
  let component: MaintenanceBannerComponent;
  let fixture: ComponentFixture<MaintenanceBannerComponent>;

  beforeEach(async () => {
    // Arrange
    await TestBed.configureTestingModule({
      imports: [MaintenanceBannerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MaintenanceBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should display the maintenance alert message', () => {
    // Arrange
    const bannerElement = fixture.debugElement.query(
      By.css('.maintenance-banner'),
    );
    const textElement = fixture.debugElement.query(By.css('.maintenance-text'));

    // Act
    fixture.detectChanges();

    // Assert
    expect(bannerElement).toBeTruthy();
    expect(textElement).toBeTruthy();
    expect(textElement.nativeElement.textContent).toBe(
      'Maintenance Alert: The site is under maintenance.',
    );
  });
});
