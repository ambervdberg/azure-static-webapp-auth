import { TestBed } from '@angular/core/testing';
import { NavigationService } from './navigation.service';
import { DOCUMENT } from '@angular/common';

describe('NavigationService', () => {
  let service: NavigationService;
  let documentMock: any;

  beforeEach(() => {
    documentMock = {
      location: {
        href: '',
      },
    };

    TestBed.configureTestingModule({
      providers: [{ provide: DOCUMENT, useValue: documentMock }],
    });

    service = TestBed.inject(NavigationService);
  });

  it('should navigate to the specified URL', () => {
    service.navigateToUrl('/test-url');
    expect(documentMock.location.href).toBe('/test-url');
  });
});
