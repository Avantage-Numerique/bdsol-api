import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";

//
//skos:ConceptScheme
export const compatibilityDBTaxonomyToArtsData: CompatibilityOntology = {
    [EntityTypesEnum.taxonomy]: {
        "@type": "",
        description: "",
        external: "",
        compatibility: {
            name: {
                fields: ["name"],
                export: (doc) => doc.name,
                description: "Le nom de l'élément.",
            },
            description: {
                fields: ["description"],
                export: (doc) => doc.description,
                description: "Une description de l'élément.",
            },
        },
    },
};
