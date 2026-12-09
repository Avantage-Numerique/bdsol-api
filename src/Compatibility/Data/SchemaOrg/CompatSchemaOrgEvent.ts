import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

export const compatibilityDBEventToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.event]: {
        "@type": "Event",
        description:
            "Un événement se déroulant à une heure et dans un lieu précis, comme un concert, une conférence ou un festival. Les événements récurrents peuvent être structurés comme des objets Event distincts.",
        external: "https://schema.org/Event",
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
                export: (doc) => doc.shortDescription,
            },
            /* "funder": {
            fields: ["entityInCharge"],
            export: (doc) => doc.entityInCharge,
        }, */
            //organizer?
            /* "additionalType": {
            fields: ["eventType"],
            export: (doc) => doc.eventType,
        }, */
            eventAttendanceMode: {
                description:
                    "Le mode de participation d'un événement indique s'il se déroule en ligne, hors ligne ou de façon mixte.",
                fields: ["eventFormat"],
                export: (doc) => doc.eventFormat,
            },
            /* "member": {
            fields: ["team"],
            export: (doc) => doc.team.map()//map member?,
        }, */
            startDate: {
                description: "La date et l'heure de début de l'élément (au format de date ISO 8601).",
                fields: ["startDate"],
                export: (doc) => doc.startDate,
            },
            endDate: {
                description: "La date et l'heure de fin de l'élément (au format de date ISO 8601).",
                fields: ["endDate"],
                export: (doc) => doc.endDate,
            },
            /* "contactPoint": {
            fields: ["contactPoint"],
            export: (doc) => doc.contactPoint,
        }, */
            // ⚠ schema:email n'est pas défini pour Event (voir organizer / location).
            email: {
                description: "Adresse courriel.",
                fields: ["contactPoint.email.address"],
                export: (doc) => doc.contactPoint?.email?.address,
            },
            // ⚠ schema:telephone n'est pas défini pour Event (voir organizer / location).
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
            //mediaObject ??
            /* "attendee": {
            fields: ["attendees"],
            export: (doc) => doc.contactPoint.attendees,
        }, */
            /* "keywords": {
            fields: ["skills"],
            export: (doc) => doc.contactPoint.skills,
        }, */
            /* "subEvent": {
            fields: ["subEvents"],
            export: (doc) => doc.subEvents.map(),
        }, */
            //location?
        },
    },
};
