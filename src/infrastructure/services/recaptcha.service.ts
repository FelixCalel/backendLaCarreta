import { RecaptchaEnterpriseServiceClient } from '@google-cloud/recaptcha-enterprise';
import { envs } from '../../config/envs';

export class RecaptchaService {
    private client: RecaptchaEnterpriseServiceClient;
    private projectPath: string;

    constructor() {
        this.client = new RecaptchaEnterpriseServiceClient();
        this.projectPath = this.client.projectPath(envs.GOOGLE_CLOUD_PROJECT_ID);
    }

    async createAssessment(token: string, recaptchaAction: string = 'login'): Promise<{ valid: boolean; score?: number; reasons?: string[] }> {
        try {
            const request = ({
                assessment: {
                    event: {
                        token: token,
                        siteKey: envs.RECAPTCHA_SITE_KEY,
                    },
                },
                parent: this.projectPath,
            });

            const [response] = await this.client.createAssessment(request);

            if (!response.tokenProperties?.valid) {
                console.warn(`The CreateAssessment call failed because the token was: ${response.tokenProperties?.invalidReason}`);
                return { valid: false };
            }

            if (response.tokenProperties.action === recaptchaAction) {
                const score = response.riskAnalysis?.score ?? 0;
                const reasons = response.riskAnalysis?.reasons?.map(r => r.toString()) ?? [];

                return {
                    valid: true,
                    score,
                    reasons
                };
            } else {
                console.warn("The action attribute in your reCAPTCHA tag does not match the action you are expecting to score");
                return { valid: false };
            }

        } catch (error) {
            console.error("Error creating assessment:", error);
            return { valid: false };
        }
    }
}
