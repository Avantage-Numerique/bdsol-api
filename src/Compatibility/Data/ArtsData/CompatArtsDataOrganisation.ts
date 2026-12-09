import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";

export const compatibilityDBOrganisationToArtsData: CompatibilityOntology = {
    [EntityTypesEnum.organisation]: {
        "@type": "Organization",
        description:
            "Sous classe de http://schema.org/Thing. Dans le modèle de donnée d'Artsdata, schema:Organization est aussi une sous classe de dbo:Agent.",
        external: "https://docs.artsdata.ca/classes/organization.html",
        compatibility: {
            name: {
                fields: ["name"],
                export: (doc) => [{ "@value": doc.name, "@language": "fr" }],
                description: "Le nom de l'élément. Indiquez la langue (@en, @fr).",
            },
            url: {
                fields: ["contactPoint.website.url"],
                export: (doc) => doc.contactPoint?.website?.url,
                description: "URL de l'élément. URL officielle de l'organisation.",
            },
            sameAs: {
                fields: ["sameAs"],
                export: (doc) => doc.sameAs?.map((elem: any) => elem.url),
                description:
                    "URL d'une page web de référence qui indique sans ambiguïté l'identité de l'élément. Par exemple, l'URL de la page Wikipédia, de l'entrée Wikidata ou du site web officiel de l'élément. Utilisez de préférence un ID Artsdata obtenu par l'API du service de réconciliation d'Artsdata, et au besoin d'autres profils de réseaux sociaux et des identifiants globaux externes comme Wikidata et ISNI.",
            },
            description: {
                fields: ["description"],
                export: (doc) => doc.description,
                description: "Une description de l'élément.",
            },
            //image..?
            //We don't store this type of information (such as Canadian Business Number)
            /*
            {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Example Arts Organization",
                "url": "https://example.org",
                "identifier": {
                    "@type": "PropertyValue",
                    "propertyID": "BN",
                    "value": "801228875"*
                }
            }
            */
            /* identifier: {
                fields: ["uri"],
                export: (doc) => doc.uri,
            }, */
            disambiguatingDescription: {
                fields: ["shortDescription"],
                export: (doc) => doc.shortDescription,
                description:
                    "Une sous-propriété de description. Une courte description de l'élément utilisée pour le distinguer d'autres éléments similaires. Les informations d'autres propriétés (notamment name) peuvent être nécessaires pour que la description soit utile à la désambiguïsation.",
            },
            //Pas sûr de comment modifier l'entité pour l'export vu que c'est un id.
            //Pas sûr avec address aussi qui existe. À valider avec le nouveau format de lieu suite à la carte
            /* location: {
                fields: ["location"],
                export: (doc) =>
                    doc.location.map((el: any) => ({
                        "@type": "Place",
                        "@id": el,//uri!
                    })),
            }, */
        },
    },
};
