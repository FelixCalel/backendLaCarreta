import { envs } from "../../../config/envs";
import axios from "axios";

export const verifyRecaptcha = async (token: string): Promise<boolean> => {
    if (!token) return false;
    try {
        const response = await axios.post(
            `https://www.google.com/recaptcha/api/siteverify`,
            null,
            {
                params: {
                    secret: envs.RECAPTCHA_SECRET_KEY,
                    response: token,
                },
            }
        );
        const data = response.data;
        return data.success && data.score >= 0.5;
    } catch (error) {
        console.error("Error verifying reCAPTCHA:", error);
        return false;
    }
};
