import { CompatibilityOntology } from "../../types";
import { EntityTypesEnum } from "@src/Entities/EntityTypes";

export const compatibilityDBPersonToArtsData: CompatibilityOntology = {
    [EntityTypesEnum.person]: {
        "@type": "Person",
        description: "Sous classe de http://schema.org/Thing",
        external: "https://docs.artsdata.ca/classes/person.html",
        compatibility: {
            name: {
                fields: ["firstName", "lastName"],
                export: (doc) => [{ "@value": doc.firstName + " " + doc.lastName, "@language": "fr" }],
                description: "Le nom de l'élément.",
            },
            alternateName: {
                fields: ["nickname"],
                export: (doc) => doc.nickname,
                description: "Un alias pour l'élément.",
            },
            url: {
                fields: ["url"],
                export: (doc) => doc.contactPoint?.website?.url,
                description: "URL de l'élément.",
            },
            sameAs: {
                fields: ["sameAs"],
                export: (doc) => doc.sameAs?.map((elem: any) => elem.url),
                description:
                    "URL d'une page web de référence qui indique sans ambiguïté l'identité de l'élément. Par exemple, l'URL de la page Wikipédia, de l'entrée Wikidata ou du site web officiel de l'élément.",
            },
            description: {
                fields: ["description"],
                export: (doc) => doc.description,
                description: "Une description de l'élément.",
            },
            disambiguatingDescription: {
                fields: ["shortDescription"],
                export: (doc) => doc.shortDescription,
                description:
                    "Une sous-propriété de description. Une courte description de l'élément utilisée pour le distinguer d'autres éléments similaires. Les informations d'autres propriétés (notamment name) peuvent être nécessaires pour que la description soit utile à la désambiguïsation.",
            },
            /* image: {
            fields: ["mainImage"],
            export: (doc) => doc.mainImage,
        }, */
        },
    },
};
