import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  private readonly document = inject(DOCUMENT);

  navigateToUrl(url: string): void {
    this.document.location.href = url;
  }
}
