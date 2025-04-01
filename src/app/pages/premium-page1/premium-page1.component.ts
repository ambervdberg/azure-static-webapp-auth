import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-premium-page1',
  imports: [],

  template: '<h1>Premium Page 1</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PremiumPage1Component {}
