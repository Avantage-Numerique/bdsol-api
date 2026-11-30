import mongoose, { Schema } from "mongoose";
import type { DbProvider } from "@database/DatabaseDomain";

import AbstractModel from "@core/Model";
import PlacesService from "@src/Places/Services/PlacesService";

import { middlewarePopulateProperty, taxonomyPopulate } from "@src/Taxonomy/Middlewares/TaxonomiesPopulate";
import { populateUser } from "@src/Users/Middlewares/populateUser";

import { Meta } from "@src/Moderation/Schemas/MetaSchema";
import { PlaceSchema } from "@src/Places/Schemas/PlaceSchema";
import { PostalAddress } from "@src/Places/Schemas/PostalAddressSchema";
// import { Room } from "@src/Places/Schemas/RoomSchema";
import { generateEntityContent } from "@src/GeneratedContent/GenerateContent";
import { UriObject } from "@src/Database/Schemas/URISchema";
import { SameAs } from "@src/Database/Schemas/SameAsSchema";

class Place extends AbstractModel {
    /** @protected @static Singleton instance */
    protected static _instance: Place;
    private constructor() {
        super();
    }

    /** @public @static Model singleton instance constructor */
    public static getInstance(doIndexes = true): Place {
        if (Place._instance === undefined) {
            Place._instance = new Place();

            //events must be defined before assigning to mongoose : https://mongoosejs.com/docs/middleware.html#defining
            Place._instance.registerEvents();

            //Setting virtuals
            Place._instance.schema.virtual("type").get(function () {
                return Place._instance.modelName;
            });

            if (doIndexes) Place._instance.registerIndexes();

            Place._instance.initSchema();

            //Index
            //Place._instance.schema.index({ "Place.Place":1});
        }
        return Place._instance;
    }

    public registerIndexes(): void {
        //Indexes
        Place._instance.schema.index({ uri: 1 });
        Place._instance.schema.index(
            {
                name: "text",
                slug: "text",
                city: "text",
                province: "text",
                country: "text",
                description: "text",
            },
            {
                default_language: "french",
                //Note: if changed, make sure database really changed it by usings compass or mongosh (upon restart doesn't seem like it)
                weights: {
                    name: 1,
                    city: 1,
                    province: 1,
                    country: 1,
                    slug: 1,
                    description: 1,
                },
            }
        );
    }
    public dropIndexes(): void {
        return;
    }

    /** @public Model lastName */
    modelName: string = "Place";

    /** @public Collection Name in database*/
    collectionName: string = "Places";

    /** @public Connection mongoose */
    connection: mongoose.Connection;
    provider: DbProvider;
    service: PlacesService;
    mongooseModel: mongoose.Model<any>;

    /** @public Database schema */
    schema: Schema = new Schema<PlaceSchema>(
        {
            name: {
                type: String,
                minlength: 2,
                required: true,
            },
            description: {
                type: String,
            },
            shortDescription: {
                type: String,
                maxLength: 160,
            },
            // rooms: {
            //     type: [Room.schema],
            // },
            latitude: {
                type: String,
                required: true,
                validate: {
                    validator: (value: string) => {
                        const n = Number(value);
                        return value.trim() !== "" && Number.isFinite(n) && n >= -90 && n <= 90;
                    },
                    message: "Latitude must be a number between -90 and 90",
                },
            },
            longitude: {
                type: String,
            },
            placeType: {
                type: [mongoose.Types.ObjectId],
                ref: "Taxonomy",
            },
            slug: {
                type: String,
                slug: "name",
                slugPaddingSize: 3,
                index: true,
                unique: true,
            },
            mainImage: {
                type: Schema.Types.ObjectId,
                ref: "Media",
            },

            postalAddress: {
                type: PostalAddress.schema,
            },
            nomatimObject: {
                type: Object,
            },
            // sameAs: {
            //     type: [SameAs.schema],
            // },
            meta: {
                type: Meta.schema,
            },
            uri: UriObject.field,
        },
        {
            toJSON: { virtuals: true },
            timestamps: true,
        }
    );

    /** @abstract Used to return attributes and rules for each field of this entity. */
    public fieldInfo: any = [];

    /** @abstract Set of rules that are verified for every field of this entity. */
    public ruleSet: any = [];

    /**
     * @get the field that are searchable.
     * @return {Array} the field slug/names.
     */
    get searchSearchableFields(): object {
        return ["name", "description", "postalAddress"];
    }

    /**
     * @public @method dataTransfertObject Format the document for the public return.
     * @todo faire une version qu'on a un objet adapté au document et non mandatoir sur toute les propriétés inscrite.
     * @param document
     * @return {any}
     */
    public dataTransfertObject(document: any) {
        return {
            _id: document._id ?? "",
            name: document.name ?? "",
            description: document.description ?? "",
            slug: document.slug ?? "",
            mainImage: document.mainImage ?? "",
            postalAddress: document.postalAddress ?? {},
            shortDescription: document.shortDescription ?? "",
            latitude: document.latitude ?? "",
            longitude: document.longitude ?? "",
            // rooms: document.rooms ?? [],
            placeType: document.placeType ?? [],
            nomatimObject: document.nomatimObject ?? {},
            // sameAs: document.sameAs ?? [],
            meta: document.meta ?? {},
            uri: document.uri ?? "",
            type: document.type ?? "",
            createdAt: document.createdAt ?? "",
            updatedAt: document.updatedAt ?? "",
        };
    }

    public async documentation(): Promise<any> {
        return "";
    }

    /**
     * Register mongoose events, for now pre-save, pre-findOneAndUpdate
     */
    public registerEvents(): void {
        this.schema.pre("find", function () {
            if (this.getOptions().skipPopulate) return;

            middlewarePopulateProperty(this, "mainImage");
            taxonomyPopulate(this, "placeType");

            //populateUser(this, "meta.requestedBy");
            //populateUser(this, "meta.lastModifiedBy");
        });

        this.schema.pre("findOne", function () {
            if (this.getOptions().skipPopulate) return;
            middlewarePopulateProperty(this, "mainImage");

            taxonomyPopulate(this, "placeType");

            populateUser(this, "meta.requestedBy");
            populateUser(this, "meta.lastModifiedBy");
        });
    }
}

export default Place;
