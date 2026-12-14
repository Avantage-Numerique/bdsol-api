import { CustomValidator } from "express-validator";
import { avnuUIDBaseUriRegex } from "@src/Data/ApiData";

export class isAvnuUID {
    /**
     * Method to validate string is an AVNU PUID URI
     * @param raw {string}
     * @return Boolean
     */
    public static validate(raw: string): boolean {
        return typeof raw === "string" && avnuUIDBaseUriRegex.test(raw);
    }

    /**
     * Middleware getter of the function to be added as the function.
     */
    public static validatorCustom(): CustomValidator {
        return (value) => {
            return isAvnuUID.validate(value);
        };
    }
}
