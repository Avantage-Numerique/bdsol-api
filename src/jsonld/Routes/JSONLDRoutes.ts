import express, { NextFunction, Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { param } from "express-validator";
import JSONLDController from "@src/jsonld/Controllers/JSONLDController";

import { ErrorResponse } from "@src/Http/Responses/ErrorResponse";
import AbstractRoute from "@src/Abstract/Route";
import { IdUintSanitizerAlias } from "@src/Security/SanitizerAliases/IdUintSanitizerAlias";

class JSONLDRoutes extends AbstractRoute {
    public routerInstance: express.Router;
    public routerInstanceAuthentification: express.Router;
    public controllerInstance: JSONLDController = JSONLDController.getInstance();

    middlewaresDistribution = {
        all: [],
        byEntityUID: [IdUintSanitizerAlias("uriId", false, param)],
        byEntityUri: [],
    };
    defaultMiddlewaresDistribution = {};

    public setupAdditionnalAuthRoutes(router: express.Router): express.Router {
        return router;
    }
    public setupAdditionnalPublicRoutes(router: express.Router): express.Router {
        return router;
    }

    constructor() {
        super();
        this.routerInstance = express.Router();
        this.routerInstanceAuthentification = express.Router();
    }

    /**
     * Public routes init
     * Setup all the endpoint that can be reachable when no token is added to the header (public)
     * @return {express.Router} router for the public routes
     * @public @method
     */
    public setupPublicRoutes(): express.Router {
        this.routerInstance.get("/entity/:uid", [
            ...this.addMiddlewares("all"),
            ...this.addMiddlewares("byEntityUID"),
            this.getJsonLDByUidHandler.bind(this),
            this.routeSendResponse.bind(this),
        ]);
        this.routerInstance.get("/entity/uri/:uri", [
            ...this.addMiddlewares("all"),
            ...this.addMiddlewares("byEntityUri"),
            this.getJsonLDByUriHandler.bind(this),
            this.routeSendResponse.bind(this),
        ]);
        // can be deprecated
        /*this.routerInstance.get("/:entity/:id", [
            ...this.addMiddlewares("all"),
            this.getJsonLDByEntityAndIdHandler.bind(this),
            this.routeSendResponse.bind(this),
        ]);*/
        return this.routerInstance;
    }

    public setupAuthRoutes(): express.Router {
        return this.routerInstanceAuthentification;
    }

    protected getOntologyQueryVarsOntologyFromRequest(req: Request) {
        const { ontology } = req.query;
        return;
    }

    public async getJsonLDByUriHandler(req: Request, res: Response, next: NextFunction): Promise<any> {
        const { params } = req;
        const { ontology } = req.query;
        //santize query there.
        let jsonldContent;
        try {
            if (ontology && typeof ontology !== "string") {
                throw new Error("Invalid ontology");
            }

            jsonldContent = await this.controllerInstance.getJsonLDByUri(params.uid, ontology);
        } catch (e) {
            res.serviceResponse = ErrorResponse.create(
                new Error(ReasonPhrases.BAD_REQUEST),
                StatusCodes.BAD_REQUEST,
                String(e)
            );
            return next();
        }
        res.set("Content-Type", "application/ld+json");
        return res.status(StatusCodes.OK).json(jsonldContent);
    }

    public async getJsonLDByUidHandler(req: Request, res: Response, next: NextFunction): Promise<any> {
        const { params } = req;
        const { ontology } = req.query;
        let jsonldContent;
        try {
            if (ontology && typeof ontology !== "string") {
                throw new Error("Invalid ontology");
            }

            jsonldContent = await this.controllerInstance.getJsonLDByUri(params.uid, ontology);
        } catch (e) {
            res.serviceResponse = ErrorResponse.create(
                new Error(ReasonPhrases.BAD_REQUEST),
                StatusCodes.BAD_REQUEST,
                String(e)
            );
            return next();
        }
        res.set("Content-Type", "application/ld+json");
        return res.status(StatusCodes.OK).json(jsonldContent);
    }

    public async getJsonLDByEntityAndIdHandler(req: Request, res: Response, next: NextFunction): Promise<any> {
        const { params } = req;
        const { ontology } = req.query;

        let jsonldContent;

        try {
            if (typeof ontology !== "string") {
                throw new Error("Missing or invalid ontology");
            }
            jsonldContent = await this.controllerInstance.getJsonLDForEntityAndId(params.entity, params.uri, ontology);
        } catch (e) {
            console.error(e);

            res.serviceResponse = ErrorResponse.create(
                new Error(ReasonPhrases.BAD_REQUEST),
                StatusCodes.BAD_REQUEST,
                String(e)
            );
            return next();
        }

        if (!jsonldContent) {
            res.serviceResponse = ErrorResponse.create(
                new Error(ReasonPhrases.BAD_REQUEST),
                StatusCodes.BAD_REQUEST,
                "Entité introuvable!!!"
            );
            return next();
        } else {
            res.set("Content-Type", "application/ld+json");
            return res.status(StatusCodes.OK).json(jsonldContent);
        }
    }
}
export default JSONLDRoutes;
