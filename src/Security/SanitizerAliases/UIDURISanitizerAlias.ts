import { body } from "express-validator";
import { ApiValidatingSanitizingChainType } from "../ExpressValidator/ApiValidatingSanitizingChain";

const UIDURISanitizerAlias = (
    param: string,
    isOptional: boolean = true,
    source = body
): ApiValidatingSanitizingChainType => {
    let chain: ApiValidatingSanitizingChainType = source(param);
    chain = chain.optional({ values: "falsy" });

    if (!isOptional) {
        chain = chain.notEmpty().withMessage("${field} est requis");
    }

    chain = chain.stripLow().trim().isInt({ min: 0 }).toInt();

    return chain;
};

export { UIDURISanitizerAlias };
