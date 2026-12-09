import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

//https://schema.org/DefinedTerm
export const compatibilityDBTaxonomyToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.taxonomy]: {
        "@type": "DefinedTerm",
        description: "",
        external: "https://schema.org/DefinedTerm",
        compatibility: {
            termCode: {
                description: "le code unique du terme.",
                fields: ["slug"],
                export: (doc) => doc.slug,
            },
            inDefinedTermSet: {
                description: "La taxonomie du terme.",
                fields: ["category"],
                export: (doc) => doc.category,
            },
            name: {
                description: "Le nom de l'élément.",
                fields: ["name"],
                export: (doc) => doc.name,
            },
            description: {
                description: "Une description de l'élément.",
                fields: ["description"],
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.description);
                },
            },
        },
    },
};
