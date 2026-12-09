import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";
import { Html } from "@src/Helpers/Html";

export const compatibilityDBPlaceToSchemaOrg: CompatibilityOntology = {
    [EntityTypesEnum.place]: {
        "@type": "PostalAddress",
        description: "L'adresse postale",
        external: "https://schema.org/PostalAddress",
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
            streetAddress: {
                description: "L'adresse civique. Par exemple, 1600 Amphitheatre Pkwy.",
                fields: ["address"],
                export: (doc) => doc.address,
            },
            addressLocality: {
                description:
                    "La localité où se trouve l'adresse civique, et qui est située dans la région. Par exemple, Mountain View.",
                fields: ["city"],
                export: (doc) => doc.city,
            },
            addressRegion: {
                description:
                    "La région où se trouve la localité, et qui est située dans le pays. Par exemple, la Californie ou une autre division administrative de premier niveau appropriée.",
                fields: ["region"],
                export: (doc) => doc.region,
            },
            // ⚠ AdministrativeArea est un type (classe), pas une propriété de PostalAddress.
            AdministrativeArea: {
                description: "Une région géographique, généralement sous la juridiction d'un gouvernement particulier.",
                fields: ["mrc"],
                export: (doc) => doc.mrc,
            },
            //Cannot have 2 property with same key
            /* "addressRegion": {
            fields: ["province"],
            export: (doc) => doc.province,
        }, */
            postalCode: {
                description: "Le code postal. Par exemple, 94043.",
                fields: ["postalCode"],
                export: (doc) => doc.postalCode,
            },
            addressCountry: {
                description:
                    "Le pays. Il est recommandé d'utiliser le format ISO 3166-1 alpha-2 à deux lettres, par exemple « US ». Pour la rétrocompatibilité, un code ISO 3166-1 alpha-3 à trois lettres comme « SGP » ou un nom de pays complet comme « Singapore » peut aussi être utilisé.",
                fields: ["country"],
                export: (doc) => doc.country,
            },
            // ⚠ schema:latitude est défini pour Place / GeoCoordinates, pas PostalAddress.
            latitude: {
                description: "La latitude d'un lieu. Par exemple 37.42242 (WGS 84).",
                fields: ["latitude"],
                export: (doc) => doc.latitude,
            },
            // ⚠ schema:longitude est défini pour Place / GeoCoordinates, pas PostalAddress.
            longitude: {
                description: "La longitude d'un lieu. Par exemple -122.08585 (WGS 84).",
                fields: ["longitude"],
                export: (doc) => doc.longitude,
            },
            //MediaObject?
        },
    },
};
