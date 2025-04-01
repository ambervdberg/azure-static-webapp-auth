import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-beta-page',
  imports: [],
  template: '<h1>Beta Page</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BetaPageComponent {}
