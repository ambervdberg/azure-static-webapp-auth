import { AppConfigurationClient } from "@azure/app-configuration";
import {
	type HttpRequest,
	type HttpResponseInit,
	type InvocationContext,
	app,
} from "@azure/functions";

const appConfigConnectionString = process.env.APPCONFIG_CONNECTION_STRING;

export async function GetAppConfig(
	request: HttpRequest,
	context: InvocationContext,
): Promise<HttpResponseInit> {
	context.log(`Http function processed request for url "${request.url}"`);

	context.log("appConfigConnectionString", appConfigConnectionString);

	if (!appConfigConnectionString) {
		context.log("No App Configuration connection string found.");
		return {
			status: 500,
			body: "App Configuration connection string is not set.",
		};
	}

	try {
		const appConfigClient = new AppConfigurationClient(
			appConfigConnectionString,
		);

		// Fetch feature flags
		const betaFlagSetting = await appConfigClient.getConfigurationSetting({
			key: ".appconfig.featureflag/EnableBetaHomePage",
		});

		const maintenanceFlagSetting =
			await appConfigClient.getConfigurationSetting({
				key: ".appconfig.featureflag/ShowMaintenanceBanner",
			});

		const featureFlags = {
			enableBetaHomePage: JSON.parse(betaFlagSetting.value ?? "{}").enabled,
			showMaintenanceBanner: JSON.parse(maintenanceFlagSetting.value ?? "{}")
				.enabled,
		};

		return {
			status: 200,
			jsonBody: {
				featureFlags,
			},
		};
	} catch (err: unknown) {
		context.error(
			`Error fetching feature flags: ${(err as Error).message}`,
			err,
		);
		return {
			status: 500,
			body: "An error occurred while processing the request.",
		};
	}
}

app.http("GetAppConfig", {
	methods: ["GET", "POST"],
	authLevel: "anonymous",
	handler: GetAppConfig,
});
