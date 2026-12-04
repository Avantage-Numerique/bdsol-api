import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

export const compatibilityDBProjectToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.project]: {
        "@type": "Project",
        description:
            "Une entreprise (potentiellement individuelle, mais généralement collaborative), planifiée dans le but d'atteindre un objectif précis.",
        external: "https://schema.org/Project",
        compatibility: {
            name: {
                description: "Le nom de l'élément.",
                fields: ["name"],
                export: (doc) => doc.name,
            },
            alternateName: {
                description: "Un alias pour l'élément.",
                fields: ["alternateName"],
                export: (doc) => doc.alternateName,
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
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.shortDescription);
                },
            },
            /* "creator": {
            fields: ["entityInCharge"],
            export: (doc) => doc.entityInCharge,
        }, */
            // ⚠ schema:producer est défini pour CreativeWork / Service, pas Project.
            producer: {
                description:
                    "La personne ou l'organisation qui a produit l'œuvre (p. ex. un album de musique, un film, une série télé ou radio, etc.).",
                fields: ["producer"],
                export: (doc) => doc.producer,
            },
            /* "contactPoint": {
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
            location: {
                description:
                    "Le lieu où, par exemple, un événement se déroule, une organisation est située ou une action a lieu.",
                fields: ["location"],
                export: (doc) => doc.location, //map les locations
            },
            //members[member]
            member: {
                description:
                    "Un membre d'une Organization ou d'un ProgramMembership. Des organisations peuvent être membres d'organisations; ProgramMembership s'applique généralement aux individus.",
                fields: ["team.member"],
                export: (doc) => doc.team.map((teamMember: any) => teamMember.member), //map member ?
            },
            /* "sponsor": {
            fields: ["sponsor"],
            export: (doc) => doc.sponsor.map(),//Map sponsor?
        }, */
            /* "keywords": {
            fields: ["skills"],
            export: (doc) => doc.skills.map(),//Map skills name?
        }, */
            /* "owns": {
            fields: ["equipment"],
            export: (doc) => doc.equipment.map(),//Map equipment?
        }, */
            //DateTime pour ScheduleBudget?
            //mediaObject ??
        },
    },
};
