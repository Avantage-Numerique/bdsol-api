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
                fields: ["name"],
                export: (doc) => doc.name,
            },
            alternateName: {
                fields: ["alternateName"],
                export: (doc) => doc.alternateName,
            },
            description: {
                fields: ["description"],
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.description);
                },
            },
            disambiguatingDescription: {
                fields: ["shortDescription"],
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.shortDescription);
                },
            },
            /* "creator": {
            fields: ["entityInCharge"],
            export: (doc) => doc.entityInCharge,
        }, */
            producer: {
                fields: ["producer"],
                export: (doc) => doc.producer,
            },
            /* "contactPoint": {
            fields: ["contactPoint"],
            export: (doc) => doc.contactPoint,
        }, */
            email: {
                fields: ["contactPoint.email.address"],
                export: (doc) => doc.contactPoint?.email?.address,
            },
            telephone: {
                fields: ["contactPoint.tel"],
                export: (doc) =>
                    `${doc.contactPoint?.tel?.num ? doc.contactPoint?.tel?.num : ""}${doc.contactPoint?.tel?.ext ? " #" + doc.contactPoint?.tel?.ext : ""}`,
            },
            url: {
                fields: ["contactPoint.website"],
                export: (doc) => doc.contactPoint?.website?.url,
            },
            location: {
                fields: ["location"],
                export: (doc) => doc.location, //map les locations
            },
            //members[member]
            member: {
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
