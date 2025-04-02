import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";

export type BannerType = "maintenance" | "error" | "info" | "warning";

@Component({
	selector: "app-banner",
	imports: [CommonModule],
	templateUrl: "./banner.component.html",
	styleUrl: "./banner.component.css",
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
})
export class BannerComponent {
	message = input("Maintenance Alert: The site is under maintenance.");
	type = input("maintenance");
}
