import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-maintenance-banner',
  imports: [CommonModule],
  templateUrl: './maintenance-banner.component.html',
  styleUrl: './maintenance-banner.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaintenanceBannerComponent {}
