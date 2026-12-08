import { RefSchema } from "@ref/Data/types";
import { createRefType } from "@ref/Data/utils";
import { refSubMeta } from "./RefSubMeta";

export const refPostalAddress: RefSchema = {
    type: createRefType("object"),
    fields: {
        address: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        city: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        region: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        mrc: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        province: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        postalCode: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        country: {
            cardinality: "0..1",
            type: createRefType("string"),
        },
        subMeta: {
            cardinality: "0..1",
            type: createRefType("object"),
            fields: refSubMeta.fields,
        },
    },
};
