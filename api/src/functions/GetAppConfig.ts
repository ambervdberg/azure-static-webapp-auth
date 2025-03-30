import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from '@azure/functions';
import { AppConfigurationClient } from '@azure/app-configuration';
import { DefaultAzureCredential } from '@azure/identity';

const credential = new DefaultAzureCredential();

const appConfigEndpoint = process.env.APPCONFIG_ENDPOINT;

export async function GetAppConfig(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  context.log(`Http function processed request for url "${request.url}"`);

  context.log('appConfigEndpoint', appConfigEndpoint);
  try {
    const appConfigClient = new AppConfigurationClient(
      'https://app-config-auth.azconfig.io',
      credential,
    );

    console.log('AppConfig client created successfully.');

    // Fetch feature flags
    const betaFlagSetting = await appConfigClient.getConfigurationSetting({
      key: '.appconfig.featureflag/EnableBetaHomePage',
    });

    const maintenanceFlagSetting =
      await appConfigClient.getConfigurationSetting({
        key: '.appconfig.featureflag/ShowMaintenanceBanner',
      });

    const featureFlags = {
      enableBetaHomePage: JSON.parse(betaFlagSetting.value ?? '{}').enabled,
      showMaintenanceBanner: JSON.parse(maintenanceFlagSetting.value ?? '{}')
        .enabled,
    };

    return {
      status: 200,
      jsonBody: {
        featureFlags,
      },
    };
  } catch (err: any) {
    context.error(`Error fetching feature flags: ${err.message}`, err);
    return {
      status: 500,
      body: 'An error occurred while processing the request.',
    };
  }
}

app.http('GetAppConfig', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  handler: GetAppConfig,
});
