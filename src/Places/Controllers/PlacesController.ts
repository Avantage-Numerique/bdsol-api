import mongoose from "mongoose";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import AbstractController from "@core/Controller";
import PlacesService from "@src/Places/Services/PlacesService";

import { User } from "@src/Users/UsersDomain";
import Place from "@src/Places/Models/Place";
import Event from "@src/Events/Models/Event";
import Organisation from "@src/Organisations/Models/Organisation";
import Taxonomy from "@src/Taxonomy/Models/Taxonomy";
import Media from "@src/Media/Models/Media";

import { lookupModelsByQueries } from "@src/Database/HelperAggregate";
import ServiceAggregate from "@src/Database/ServiceAggregate";

import { SuccessResponse } from "@src/Http/Responses/SuccessResponse";
import { ErrorResponse } from "@src/Http/Responses/ErrorResponse";
import { ApiResponseContract } from "@src/Http/Responses/ApiResponse";

class PlacesController extends AbstractController {
    /** @private @static Singleton instance */
    private static _instance: AbstractController;

    /** @public PersonsService */
    service: PlacesService;

    /** @public Model */
    entity: Place;

    name: string = "Place";

    private constructor() {
        super();
        this.entity = Place.getInstance();
        this.service = PlacesService.getInstance(this.entity);
    }

    /**
     * @public @static @method getInstance Create the singleton instance if not existing
     * @return {PlacesController} Controller singleton constructor
     */
    public static getInstance(): AbstractController {
        if (typeof PlacesController._instance === "undefined") {
            PlacesController._instance = new PlacesController();
        }
        return PlacesController._instance;
    }

    public async single(requestData: any): Promise<ApiResponseContract> {
        return await this.aggregateSingle(requestData.slug);
    }

    public async aggregateSingle(slug: any): Promise<ApiResponseContract> {
        /**
         * regroup Linked entity from a 1:n relation where person is linked.
         * linkField : Property in the AppModel that
         */
        const query: Array<any> = lookupModelsByQueries([
            {
                appModel: Organisation.getInstance(),
                foreignField: "location",
            },
            {
                appModel: Event.getInstance(),
                foreignField: "location",
            },
        ]);

        query.push({
            // Virtuals
            $addFields: {
                "organisations.type": Organisation.getInstance().modelName,
                "events.type": Event.getInstance().modelName,
                type: Place.getInstance().modelName,
            },
        });

        const aggregateService = new ServiceAggregate(Place.getInstance());

        const results: any = await aggregateService.lookupMultiple({ slug: slug }, query);

        //agregation inter bd don't work (that I red).
        const userAppModel: User = User.getInstance();
        const users: mongoose.Model<any> = userAppModel.mongooseModel;

        //I'm doing it with populate because of the $lookup is just really fetching, and we need data to stay the same.
        // All the things I found and tests where not working
        const taxonomies: mongoose.Model<any> = Taxonomy.getInstance().mongooseModel;

        const media: mongoose.Model<any> = Media.getInstance().mongooseModel;
        await taxonomies.populate(results, { path: "placeType" });

        await media.populate(results, { path: "organisations.mainImage" });
        await media.populate(results, { path: "events.mainImage" });
        await media.populate(results, { path: "mainImage" });

        await users.populate(results, {
            path: "meta.requestedBy",
            select: userAppModel.publicFields(),
        });
        await users.populate(results, {
            path: "meta.lastModifiedBy",
            select: userAppModel.publicFields(),
        });

        if (results.length > 0) {
            return SuccessResponse.create(results[0], StatusCodes.OK, ReasonPhrases.OK);
        }

        return ErrorResponse.create(new Error(""), StatusCodes.NOT_FOUND, ReasonPhrases.NOT_FOUND);
    }
}

export default PlacesController;
