import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";

//No type compatibility
export const compatibilityDBEquipmentToArtsData: CompatibilityOntology = {
    [EntityTypesEnum.equipment]: {
        "@type": "",
        description: "Les équipements ne sont pas pris en compte dans le graph d'Artsdata.",
        external: "",
        compatibility: {
            description: {
                fields: ["description"],
                export: (doc) => doc.description,
                description: "Une description de l'élément.",
            },
            // ⚠ schema:abstract est défini pour CreativeWork; aucun type n'est associé ici.
            /*abstract: {
                fields: ["shortDescription"],
                export: (doc) => doc.shortDescription,
                description: "Un résumé est une courte description qui synthétise une CreativeWork.",
            },*/
            /* image: {
            fields: ["mainImage"],
            export: (doc) => doc.mainImage,
        }, */
        },
    },
};
