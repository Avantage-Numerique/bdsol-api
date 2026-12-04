import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

export const compatibilityDBPersonToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.person]: {
        "@type": "Person",
        description: "Une personne (vivante, morte, morte-vivante ou fictive).",
        external: "https://schema.org/Person",
        compatibility: {
            givenName: {
                description: "Prénom. Le « first name » d'une Person.",
                fields: ["firstName"],
                export: (doc) => doc.firstName,
            },
            familyName: {
                description: "Nom de famille d'une Person.",
                fields: ["lastName"],
                export: (doc) => doc.lastName,
            },
            alternateName: {
                description: "Nom alternatif pour cette personne.",
                fields: ["nickname"],
                export: (doc) => doc.nickname,
            },
            description: {
                description: "Une description de l'élément.",
                fields: ["description"],
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.description);
                },
            },
            disambiguatingDescription: {
                description:
                    "Une sous-propriété de description. Une courte description de l'élément utilisée pour le distinguer d'autres éléments similaires. Les informations d'autres propriétés (notamment name) peuvent être nécessaires pour que la description soit utile à la désambiguïsation.",
                fields: ["shortDescription"],
                export: (doc) => doc.shortDescription,
            },
            additionalName: {
                description: "Un nom supplémentaire pour une Person, pouvant servir de second prénom.",
                fields: ["catchphrase"],
                export: (doc) => doc.catchphrase,
            },
            /* contactPoint: {
                fields: ["contactPoint"],
                export: (doc) => doc.contactPoint,
            }, */
            email: {
                description: "Adresse courriel.",
                fields: ["contactPoint.email.address"],
                export: (doc) => doc.contactPoint?.email?.address,
            },
            telephone: {
                description: "Le numéro de téléphone.",
                fields: ["contactPoint.tel"],
                export: (doc) =>
                    `${doc.contactPoint?.tel?.num ? doc.contactPoint?.tel?.num : ""}${doc.contactPoint?.tel?.ext ? " #" + doc.contactPoint?.tel?.ext : ""}`,
            },
            url: {
                description: "URL de l'élément.",
                fields: ["contactPoint.website"],
                export: (doc) => doc.contactPoint?.website?.url,
            },
            //schema:mediaObject ??
        },
    },
};
