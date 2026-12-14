import { CustomSanitizer } from "express-validator";
import { avnuUIDBaseUriRegex } from "@src/Data/ApiData";

export class UriToIDSanitizer {
    /**
     * Method to sanitize URL to avoid wrongly formed url.
     * @param raw {string}
     */
    public static sanitize(raw: string) {
        if (typeof raw !== "string") return raw;
        const uid = avnuUIDBaseUriRegex.exec(raw);
        return uid ? Number(uid[1]) : raw;
    }

    //  MIDDLEWARE et CUSTOMSANITIZER

    /**
     * Middleware getter of the function to be added as the function.
     */
    public static validatorCustomSanitizer(): CustomSanitizer {
        return (value) => {
            return UriToIDSanitizer.sanitize(value);
        };
    }
}
