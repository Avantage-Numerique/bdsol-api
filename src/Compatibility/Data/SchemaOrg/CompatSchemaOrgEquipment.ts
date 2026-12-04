import { CompatibilityOntology } from "@src/Compatibility/types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

export const compatibilityDBEquipmentToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.equipment]: {
        "@type": "Product",
        description:
            "Tout produit ou service proposé. Par exemple : une paire de chaussures, un billet de concert, la location d'une voiture, une coupe de cheveux ou un épisode d'une série télévisée diffusé en ligne.",
        external: "https://schema.org/Product",
        compatibility: {
            name: {
                description: "Le nom de l'équipement.",
                fields: ["name"],
                export: (doc) => doc.name,
            },
            /* "category": {
            fields: ["equipmentType"],
            export: (doc) => doc.equipmentType,
        }, */
            alternateName: {
                description: "Un alias pour l'équipement.",
                fields: ["label"],
                export: (doc) => doc.label,
            },
            description: {
                description: "Une description de l'équipement.",
                fields: ["description"],
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.description);
                },
            },
            // ⚠ schema:abstract est défini pour CreativeWork, pas Product.
            disambiguatingDescription: {
                //slogan may work too.
                description: "Une courte description qui synthétise et sert à différencier avec d'autres produits.",
                fields: ["shortDescription"],
                export: (doc) => doc.shortDescription,
            },
            brand: {
                description:
                    "La ou les marques associées à un produit ou à un service, ou la ou les marques entretenues par une organisation ou une personne d'affaires.",
                fields: ["brand"],
                export: (doc) => doc.brand,
            },
            model: {
                description:
                    "Le modèle du produit. À utiliser avec l'URL d'un ProductModel ou une représentation textuelle de l'identifiant du modèle. L'URL du ProductModel peut provenir d'une source externe. Il est recommandé de fournir en plus des identifiants forts du produit via les propriétés gtin8/gtin13/gtin14 et mpn.",
                fields: ["modelName"],
                export: (doc) => doc.modelName,
            },
            //mediaObject ??
        },
    },
};
