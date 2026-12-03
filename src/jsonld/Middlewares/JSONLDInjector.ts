import { NextFunction, Request, Response } from "express";
import JSONLDController from "../Controllers/JSONLDController";
import { CompatibleOntologiesEnum } from "@src/Compatibility/types";
import LogHelper from "@src/Monitoring/Helpers/LogHelper";

export function injectJSONLD() {
    /**
     * The injectJSONLD anonymous function.
     * @param req {Request}
     * @param res {Response}
     * @param next {NextFunction}
     * @return Promise<Response<any, Record<string, any>> | undefined>
     */
    return (req: Request, res: Response, next: NextFunction) => {
        let jsonLDForResult;
        try {
            jsonLDForResult = JSONLDController.getInstance().createJsonLDForDocument(
                res.serviceResponse.data,
                CompatibleOntologiesEnum.Schemaorg
            );
        } catch (error) {
            LogHelper.error("Failed to generate JSONLD from aggregation (controller.single)", error);
        }

        if (jsonLDForResult !== undefined) {
            Object.defineProperty(res.serviceResponse.data, "_jsonld", { value: jsonLDForResult, enumerable: true });
        }

        next();
    };
}
