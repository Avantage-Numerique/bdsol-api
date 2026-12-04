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
            disambiguatingDescription: {
                description:
                    "Une sous-propriété de description. Une courte description de l'élément utilisée pour le distinguer d'autres éléments similaires. Les informations d'autres propriétés (notamment name) peuvent être nécessaires pour que la description soit utile à la désambiguïsation.",
                fields: ["shortDescription"],
                export: (doc) => {
                    return Html.sanitizeRemoveHtml(doc.shortDescription);
                },
            },
            foundingDate: {
                description: "La date de fondation de cette organisation.",
                fields: ["fondationDate"],
                export: (doc) => doc.fondationDate,
            },
            slogan: {
                description: "Un slogan ou une devise associé à l'élément.",
                fields: ["catchphrase"],
                export: (doc) => doc.catchphrase,
            },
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
            //id to entity, à voir
            location: {
                description:
                    "Le lieu où, par exemple, un événement se déroule, une organisation est située ou une action a lieu.",
                fields: ["location"],
                export: (doc) => doc.location, //map les locations
            },
            //members[member]
            // ⚠ schema:members est remplacé par schema:member.
            members: {
                description: "Un membre de cette organisation.",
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
