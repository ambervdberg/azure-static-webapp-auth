import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-admin-page1',
  imports: [],
  template: '<h1>Admin Page 1</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminPage1Component {}
