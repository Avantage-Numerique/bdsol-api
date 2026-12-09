import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";

export const compatibilityDBEventToArtsData: CompatibilityOntology = {
    [EntityTypesEnum.event]: {
        "@type": "Event",
        description:
            "Dans Artsdata, un événement est défini comme « une activité organisée qui se déroule à un moment et un lieu précis ». La classe adr:Event est considérée comme une classe équivalente à schema:Event.",
        external: "https://docs.artsdata.ca/classes/event.html",
        compatibility: {
            name: {
                fields: ["name"],
                export: (doc) => doc.name,
                description:
                    "Saisissez une appellation par laquelle l'événement est susceptible d'être recherché et reconnu. ",
            },
            description: {
                fields: ["description"],
                export: (doc) => doc.description,
                description:
                    "Courte description de l'événement. Ne répétez pas des informations factuelles tels que la date et le lieu. Ajoutez-les plutôt aux propriétés correspondantes.",
            },
            eventAttendanceMode: {
                fields: ["eventFormat"],
                export: (doc) => doc.eventFormat,
                description:
                    "Manière dont les publics assistent à l'événement, telle qu'en ligne, hors ligne ou hybride.",
            },
            startDate: {
                fields: ["startDate"],
                export: (doc) => doc.startDate,
                description: "Date et l'heure de début de l'événement, au format ISO 8601.",
            },
            endDate: {
                fields: ["endDate"],
                export: (doc) => doc.endDate,
                description: "Date et l'heure de fin de l'événement, au format ISO 8601.",
            },
            duration: {
                fields: [],
                // implémentation naïve, faudrait trouver une formule stable et réutilisable
                // suggestions :
                // https://github.com/MelleB/tinyduration
                // https://www.npmjs.com/package/iso8601-duration
                // native polyfill : https://www.npmjs.com/package/@js-temporal/polyfill
                export: (doc) => doc.endDate - doc.startDate,
                description: "Durée entre la date de début et la date de fin de l'événement, au format ISO 8601.",
            },
            location: {
                description:
                    "Le lieu où, par exemple, un événement se déroule, une organisation est située ou une action a lieu.",
                fields: ["location"],
                export: (doc) => doc.location, //map les locations
            },

            // additionalType
            // url

            // organizer
            // performer
            // workPerformed
            // offers
            // sameAs
            // inLanguage
            // eventAttendanceMode
            // eventStatus
            // alternateName
            // mainEntityOfPage
            // superEvent
            // subEvent

            /* image: {
                fields: ["mainImage"],
                export: (doc) => doc.mainImage,
            }, */
            /* subEvent: {
                fields: ["subEvents"],
                export: (doc) => doc.subEvents.map(),
            }, */
        },
    },
};
