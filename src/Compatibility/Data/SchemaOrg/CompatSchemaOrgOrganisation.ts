import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

export const compatibilityDBOrganisationToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.organisation]: {
        "@type": "Organization",
        description: "Une organisation tel une école, une ONG, une entreprise, un club, etc.",
        external: "https://schema.org/Organization",
        compatibility: {
            name: {
                fields: ["name"],
                export: (doc) => doc.name,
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
            foundingDate: {
                fields: ["fondationDate"],
                export: (doc) => doc.fondationDate,
            },
            slogan: {
                fields: ["catchphrase"],
                export: (doc) => doc.catchphrase,
            },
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
            //id to entity, à voir
            location: {
                fields: ["location"],
                export: (doc) => doc.location, //map les locations
            },
            //members[member]
            members: {
                fields: ["members.member"],
                export: (doc) => doc.team.map((teamMember: any) => teamMember.member), //map member ?
            },
            //mediaObject ??
            //id to entity, à voir
            /*owns: {
                fields: ["equipment"],
                export: (doc) => doc.equipment, //map equipment ?
            },*/
        },
    },
};
