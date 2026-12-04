import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";

export const compatibilityDBPlaceToArtsData: CompatibilityOntology = {
    [EntityTypesEnum.place]: {
        "@type": "Place",
        description:
            "Artsdata importe la classe Place de Schema.org. Dans Schema.org, un Place est défini comme une « entité ayant une étendue physique relativement fixe ».",
        external: "https://docs.artsdata.ca/classes/place.html",
        compatibility: {
            name: {
                fields: ["name"],
                export: (doc) => doc.name,
                description:
                    "Le nom sous lequel le lieu est le plus couramment connu. Si vous décrivez une salle située dans un bâtiment, par exemple une salle de spectacle, utilisez le nom de cette salle plutôt que celui du bâtiment.",
            },
            geo: {
                fields: ["latitude", "longitude"],
                export: (doc) => ({
                    "@type": "GeoCoordinates",
                    latitude: doc.latitude,
                    longitude: doc.longitude,
                }),
                description:
                    "Cette propriété est privilégiée par rapport à l’ajout explicite de la longitude et de la latitude.",
            },
            address: {
                fields: ["address", "city", "region", "mrc", "province", "postalCode", "country"],
                export: (doc) => ({
                    type: "PostalAddress",
                    streetAddress: doc.address,
                    addressLocality: `${doc.city}, ${doc.region} (${doc.mrc})`, // Nom de la ville. Peut aussi contenir le nom de la municipalité ou de la localité.
                    addressRegion: doc.province, // QC
                    addressCountry: doc.country, // CAN
                    postalCode: doc.postalCode,
                }),
                description: "L’adresse physique du lieu.",
            },
            disambiguatingDescription: {
                fields: ["description"],
                export: (doc) => doc.description,
                description:
                    "Une courte description du lieu permettant de le distinguer d’autres éléments semblables. Si cette propriété est laissée vide, Artsdata génère une description de désambiguïsation fondée sur la localité de l’entité.",
            },
            //pas de sameAs de lieux?
            /* image: {
            fields: ["mainImage"],
            export: (doc) => doc.mainImage,
            }, */
        },
    },
};
