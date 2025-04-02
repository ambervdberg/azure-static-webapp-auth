import { DOCUMENT } from "@angular/common";
import { TestBed } from "@angular/core/testing";
import { NavigationService } from "./navigation.service";

describe("NavigationService", () => {
	let service: NavigationService;
	let documentMock: NavigationService["document"];

	beforeEach(() => {
		documentMock = {
			location: {
				href: "",
			},
		} as NavigationService["document"];

		TestBed.configureTestingModule({
			providers: [{ provide: DOCUMENT, useValue: documentMock }],
		});

		service = TestBed.inject(NavigationService);
	});

	it("should navigate to the specified URL", () => {
		service.navigateToUrl("/test-url");
		expect(documentMock.location.href).toBe("/test-url");
	});
});
