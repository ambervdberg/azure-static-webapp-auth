import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { UserService } from './services/user.service';
import { FeatureFlagService } from './services/feature-flag.service';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-maintenance-banner',
  template: '<div class="test-maintenance-banner"></div>',
})
class MockMaintenanceBannerComponent {}

@Component({
  selector: 'router-outlet',
  template: '',
})
class RouterOutletStubComponent {}

describe('AppComponent', () => {
  let mockUserService: jasmine.SpyObj<UserService>;
  let mockFeatureFlagService: jasmine.SpyObj<FeatureFlagService>;

  beforeEach(async () => {
    mockUserService = jasmine.createSpyObj('UserService', [
      'fetchUserProfile',
      'login',
      'logout',
      'hasRole',
      'isAuthenticated',
    ]);
    mockFeatureFlagService = jasmine.createSpyObj('FeatureFlagService', [], {
      isBetaPageEnabled: false,
      showMaintenanceBanner: false,
    });

    mockUserService.fetchUserProfile.and.returnValue(Promise.resolve());

    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        MockMaintenanceBannerComponent,
        RouterOutletStubComponent,
      ],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: FeatureFlagService, useValue: mockFeatureFlagService },
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it(`should have the 'azure-static-webapp-auth' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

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

  it('should fetch user profile on init', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();

    // Assert
    expect(mockUserService.fetchUserProfile).toHaveBeenCalled();
  });

  it('should handle error when fetching user profile fails', async () => {
    // Arrange
    mockUserService.fetchUserProfile.and.rejectWith(new Error());
    const consoleSpy = spyOn(console, 'error');
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();
    await fixture.whenStable();

    // Assert
    expect(consoleSpy).toHaveBeenCalledWith(
      'Error fetching user profile:',
      jasmine.any(Error),
    );
  });

  it('should call UserService login method without triggering page reload', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    // Act
    app.login();

    // Assert
    expect(mockUserService.login).toHaveBeenCalled();
  });

  it('should call UserService logout method without triggering page reload', () => {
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
    const result = app['hasRole']('admin');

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
    const result = app['hasRole'](['admin', 'free']);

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
    const result = app['hasRole'](['admin', 'free']);

    // Assert
    expect(result).toBeFalse();
  });

  it('should check isAuthenticated', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    mockUserService.isAuthenticated.and.returnValue(true);

    // Act
    const result = app.isAuthenticated();

    // Assert
    expect(result).toBeTrue();
    expect(mockUserService.isAuthenticated).toHaveBeenCalled();
  });

  it('should handle null service in isAuthenticated', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    mockUserService.isAuthenticated.and.returnValue(
      undefined as unknown as boolean,
    );

    // Act
    const result = app.isAuthenticated();

    // Assert
    expect(result).toBeFalse();
  });

  it('authenticated getter should return isAuthenticated result', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    spyOn(app, 'isAuthenticated').and.returnValue(true);

    // Act
    const result = app.authenticated;

    // Assert
    expect(result).toBeTrue();
    expect(app.isAuthenticated).toHaveBeenCalled();
  });

  it('should display login button when user is not authenticated', () => {
    // Arrange
    const fixture = TestBed.createComponent(AppComponent);
    mockUserService.isAuthenticated.and.returnValue(false);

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
    mockUserService.isAuthenticated.and.returnValue(true);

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
    Object.defineProperty(mockFeatureFlagService, 'showMaintenanceBanner', {
      get: () => true,
    });
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();

    // Assert
    const bannerElement = fixture.debugElement.query(
      By.css('app-maintenance-banner'),
    );
    expect(bannerElement).toBeTruthy();
  });

  it('should hide maintenance banner when feature flag is disabled', () => {
    // Arrange
    Object.defineProperty(mockFeatureFlagService, 'showMaintenanceBanner', {
      get: () => false,
    });
    const fixture = TestBed.createComponent(AppComponent);

    // Act
    fixture.detectChanges();

    // Assert
    const bannerElement = fixture.debugElement.query(
      By.css('app-maintenance-banner'),
    );
    expect(bannerElement).toBeFalsy();
  });
});
