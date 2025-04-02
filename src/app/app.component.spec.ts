import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { UserService } from './services/user.service';
import { FeatureFlagService } from './services/feature-flag.service';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Component, Signal, signal } from '@angular/core';
import { BannerComponent } from './banner/banner.component';

@Component({
  selector: 'router-outlet',
  template: '',
})
class RouterOutletStubComponent {}

describe('AppComponent', () => {
  let mockUserService: jasmine.SpyObj<UserService>;
  let mockFeatureFlagService: jasmine.SpyObj<FeatureFlagService>;
  let isAuthenticatedSignal: Signal<boolean>;
  let errorSignal: Signal<string | null>;
  let showMaintenanceBannerSignal: Signal<boolean>;

  beforeEach(async () => {
    // Create signal mocks
    isAuthenticatedSignal = signal(false);
    errorSignal = signal<string | null>(null);
    showMaintenanceBannerSignal = signal(false);

    // Create service mocks with signals
    mockUserService = jasmine.createSpyObj(
      'UserService',
      ['fetchUserProfile', 'login', 'logout', 'hasRole'],
      {
        isAuthenticated: isAuthenticatedSignal,
        error: errorSignal,
      },
    );

    mockFeatureFlagService = jasmine.createSpyObj('FeatureFlagService', [], {
      isBetaPageEnabled: false,
      showMaintenanceBanner: false,
      showMaintenanceBannerState: showMaintenanceBannerSignal,
    });

    mockUserService.loadCurrentUserProfile.and.returnValue(Promise.resolve());

    await TestBed.configureTestingModule({
      imports: [AppComponent, BannerComponent, RouterOutletStubComponent],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: FeatureFlagService, useValue: mockFeatureFlagService },
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    // Assert
    expect(app).toBeTruthy();
  });

  it(`should have the 'azure-static-webapp-auth' title`, () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    // Assert
    expect(app.title).toEqual('azure-static-webapp-auth');
  });

  it('should render navigation elements', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    // Assert
    expect(compiled.querySelector('nav')).toBeTruthy();
  });

  it('should fetch user profile on initialization', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();

    // Assert
    expect(mockUserService.loadCurrentUserProfile).toHaveBeenCalled();
  });

  it('should call UserService login method', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    // Act
    app.login();

    // Assert
    expect(mockUserService.login).toHaveBeenCalled();
  });

  it('should call UserService logout method', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    // Act
    app.logout();

    // Assert
    expect(mockUserService.logout).toHaveBeenCalled();
  });

  it('should check hasRole with single role', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    mockUserService.hasRole.and.returnValue(true);

    // Act
    const result = app.hasRole('admin');

    // Assert
    expect(result).toBeTrue();
    expect(mockUserService.hasRole).toHaveBeenCalledWith('admin');
  });

  it('should check hasRole with array of roles', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    mockUserService.hasRole.and.callFake((role) => role === 'admin');

    // Act
    const result = app.hasRole(['admin', 'free']);

    // Assert
    expect(result).toBeTrue();
    expect(mockUserService.hasRole).toHaveBeenCalled();
  });

  it('should return false when checking for roles and none match', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    mockUserService.hasRole.and.returnValue(false);

    // Act
    const result = app.hasRole(['admin', 'free']);

    // Assert
    expect(result).toBeFalse();
  });

  it('should display login button when user is not authenticated', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();
    const loginButton = fixture.debugElement.query(
      By.css('button'),
    ).nativeElement;

    // Assert
    expect(loginButton.textContent).toBe('Login');
  });

  it('should display logout button when user is authenticated', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    (isAuthenticatedSignal as any).set(true);

    // Act
    fixture.detectChanges();
    const logoutButton = fixture.debugElement.query(
      By.css('button'),
    ).nativeElement;

    // Assert
    expect(logoutButton.textContent).toBe('Logout');
  });

  it('should show maintenance banner when feature flag is enabled', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    (showMaintenanceBannerSignal as any).set(true);

    // Act
    fixture.detectChanges();

    // Assert
    const bannerElement = fixture.debugElement.query(
      By.css('app-banner[type="maintenance"]'),
    );
    expect(bannerElement).toBeTruthy();
  });

  it('should hide maintenance banner when feature flag is disabled', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    (showMaintenanceBannerSignal as any).set(false);

    // Act
    fixture.detectChanges();

    // Assert
    const bannerElement = fixture.debugElement.query(
      By.css('app-banner[type="maintenance"]'),
    );
    expect(bannerElement).toBeFalsy();
  });

  it('should show error banner when there is an error', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    (errorSignal as any).set('Authentication failed');

    // Act
    fixture.detectChanges();

    // Assert
    const errorBanner = fixture.debugElement.query(
      By.css('app-banner[type="error"]'),
    );
    expect(errorBanner).toBeTruthy();
    expect(errorBanner.componentInstance.message()).toContain(
      'Authentication failed',
    );
  });

  it('should not show error banner when there is no error', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    (errorSignal as any).set(null);

    // Act
    fixture.detectChanges();

    // Assert
    const errorBanner = fixture.debugElement.query(
      By.css('app-banner[type="error"]'),
    );
    expect(errorBanner).toBeFalsy();
  });
});
