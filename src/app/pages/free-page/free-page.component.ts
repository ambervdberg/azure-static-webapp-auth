import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-free-page',
  imports: [],
  template: '<h1>Free user Page</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FreePageComponent {}
