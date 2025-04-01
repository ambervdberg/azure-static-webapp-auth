import { TestBed } from '@angular/core/testing';
import { FeatureFlagService } from './feature-flag.service';

describe('FeatureFlagService', () => {
  let service: FeatureFlagService;
  let fetchSpy: jasmine.Spy;
  let consoleErrorSpy: jasmine.Spy;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FeatureFlagService);

    fetchSpy = spyOn(window, 'fetch');

    consoleErrorSpy = spyOn(console, 'error');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('loadFlags', () => {
    it('should load feature flags successfully from API', async () => {
      // Arrange
      const mockResponse = {
        featureFlags: {
          enableBetaHomePage: true,
          showMaintenanceBanner: false,
        },
      };
      fetchSpy.and.resolveTo({
        json: () => Promise.resolve(mockResponse),
      } as Response);

      // Act
      await service.loadFlags();

      // Assert
      expect(fetchSpy).toHaveBeenCalledWith('/api/GetAppConfig');
      expect(service.isBetaPageEnabled).toBe(true);
      expect(service.showMaintenanceBanner).toBe(false);
    });

    it('should handle API errors properly', async () => {
      // Arrange
      const mockError = new Error('API error');
      fetchSpy.and.rejectWith(mockError);

      // Act
      await service.loadFlags();

      // Assert
      expect(fetchSpy).toHaveBeenCalledWith('/api/GetAppConfig');
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Error fetching feature flags:',
        mockError,
      );
      expect(service.isBetaPageEnabled).toBeUndefined();
      expect(service.showMaintenanceBanner).toBeUndefined();
    });

    it('should handle response parsing errors', async () => {
      // Arrange
      fetchSpy.and.resolveTo({
        json: () => Promise.reject(new Error('JSON parse error')),
      } as Response);

      // Act
      await service.loadFlags();

      // Assert
      expect(fetchSpy).toHaveBeenCalledWith('/api/GetAppConfig');
      expect(consoleErrorSpy).toHaveBeenCalled();
      expect(service.isBetaPageEnabled).toBeUndefined();
      expect(service.showMaintenanceBanner).toBeUndefined();
    });
  });
});
