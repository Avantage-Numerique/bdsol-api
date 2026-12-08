import { refDescription } from "@ref/Data/Properties/RefDescription";
import { refName } from "@ref/Data/Properties/RefName";
import { refShortDescription } from "@ref/Data/Properties/RefShortDescription";
import { refType } from "@ref/Data/Properties/RefType";
import { refMainImageLink } from "@ref/Data/RelationLinks/RefMainImageLink";
import { RefSchema } from "@ref/Data/types";
import { createRefType } from "@ref/Data/utils";
import { refMeta } from "../SubSchema/RefMeta";
import { refPostalAddress } from "../SubSchema/RefPostalAddress";
import { refUri } from "../Properties/RefUri";
import { refSameAs } from "../SubSchema/RefSameAs";

export const refPlace: RefSchema = {
    type: createRefType("object"),
    fields: {
        type: refType,
        name: refName,
        description: refDescription,
        shortDescription: refShortDescription,
        latitude: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        longitude: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        placeType: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        mainImage: refMainImageLink,
        postalAddress: {
            cardinality: "0..1",
            type: createRefType("object"),
            fields: refPostalAddress.fields,
        },
        nomatimObject: {
            cardinality: "0..1",
            type: createRefType("object"),
            fields: {},
        },
        sameAs: {
            cardinality: "0..N",
            type: createRefType("object"),
            fields: refSameAs.fields,
        },
        meta: {
            cardinality: "0..1",
            type: createRefType("object"),
            fields: refMeta.fields,
        },
        uri: refUri,
    },
};
