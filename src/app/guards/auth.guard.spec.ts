import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { authGuard } from './auth.guard';
import { UserService } from '../services/user.service';

describe('authGuard', () => {
  let mockRouter: jasmine.SpyObj<Router>;
  let mockUserService: jasmine.SpyObj<UserService>;
  let mockRoute: ActivatedRouteSnapshot;
  let mockState: RouterStateSnapshot;

  beforeEach(() => {
    // Arrange
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockUserService = jasmine.createSpyObj('UserService', ['isAuthenticated']);
    mockRoute = {} as ActivatedRouteSnapshot;
    mockState = { url: '/dashboard' } as RouterStateSnapshot;

    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: UserService, useValue: mockUserService },
      ],
    });
  });

  it('should allow activation when user is authenticated', () => {
    // Arrange
    mockUserService.isAuthenticated.and.returnValue(true);

    // Act
    const result = TestBed.runInInjectionContext(() =>
      authGuard(mockRoute, mockState),
    );

    // Assert
    expect(result).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it('should redirect to home and prevent activation when user is not authenticated', () => {
    // Arrange
    mockUserService.isAuthenticated.and.returnValue(false);

    // Act
    const result = TestBed.runInInjectionContext(() =>
      authGuard(mockRoute, mockState),
    );

    // Assert
    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/home']);
  });
});
