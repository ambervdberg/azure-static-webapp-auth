import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { featureFlagGuard } from './feature-flag.guard';
import { FeatureFlagService } from '../services/feature-flag.service';

describe('featureFlagGuard', () => {
  let mockRouter: jasmine.SpyObj<Router>;
  let mockFeatureFlagService: jasmine.SpyObj<FeatureFlagService>;
  let mockRoute: ActivatedRouteSnapshot;
  let mockState: RouterStateSnapshot;

  beforeEach(() => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockFeatureFlagService = jasmine.createSpyObj('FeatureFlagService', [], {
      isBetaPageEnabled: false,
    });
    mockRoute = {} as ActivatedRouteSnapshot;
    mockState = { url: '/beta-page' } as RouterStateSnapshot;

    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: FeatureFlagService, useValue: mockFeatureFlagService },
      ],
    });
  });

  it('should allow activation when beta feature flag is enabled', () => {
    // Arrange
    Object.defineProperty(mockFeatureFlagService, 'isBetaPageEnabled', {
      get: () => true,
    });

    // Act
    const result = TestBed.runInInjectionContext(() =>
      featureFlagGuard(mockRoute, mockState),
    );

    // Assert
    expect(result).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it('should redirect to home and prevent activation when beta feature flag is disabled', () => {
    // Arrange
    Object.defineProperty(mockFeatureFlagService, 'isBetaPageEnabled', {
      get: () => false,
    });

    // Act
    const result = TestBed.runInInjectionContext(() =>
      featureFlagGuard(mockRoute, mockState),
    );

    // Assert
    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
  });
});
