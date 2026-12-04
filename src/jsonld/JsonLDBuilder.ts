import { compatibilityData, ontologiesMetaData } from "@src/Compatibility/CompatibilityObject";
import { CompatibleEntity, CompatibleOntologiesEnum } from "@src/Compatibility/types";

type MinimalDocument = { type: CompatibleEntity; uri: string };

export class JSONLDBuilder {
    public static maxDepth: number = 4;

    /**
     * Recursive static function to build ld+json from document.
     * @param doc {MinimalDocument}
     * @param compatibleOntology {CompatibleOntologiesEnum}
     * @param depth {number}
     */
    public static build<TDocument extends MinimalDocument>(
        doc: TDocument,
        compatibleOntology: CompatibleOntologiesEnum,
        depth: number = 1
    ): Record<string, unknown> {
        const entityCompatibility = compatibilityData[compatibleOntology][doc.type];

        if (!entityCompatibility) {
            return {}; //Pourrait retourner une erreur aucune compatibilité
        }

        const jsonld: Record<string, unknown> = {};

        //Add @context, @type
        this.buildMetadata(jsonld, doc, compatibleOntology, depth);
        //For each compatible property
        for (const [property, entry] of Object.entries(entityCompatibility.compatibility)) {
            //Parse database object with source function
            const value = entry.export?.(doc);

            //Confirm if we should include the result in JSONLD
            if (!this.shouldIncludeValue(value)) {
                continue;
            }
            //Add value to JSONLD according to the value
            this.assignValue(jsonld, property, value, compatibleOntology, depth);
        }

        return jsonld;
    }

    private static buildMetadata<TDocument extends MinimalDocument>(
        jsonld: Record<string, unknown>,
        doc: TDocument,
        compatibleOntology: CompatibleOntologiesEnum,
        depth: number
    ): void {
        if (depth == 1) {
            //Le context qui défini le type et ses propriétés
            jsonld["@context"] = ontologiesMetaData[compatibleOntology].contextUrl;
        }
        //@type est le type qui est décrit dans le @context
        jsonld["@type"] = compatibilityData[compatibleOntology][doc.type]?.["@type"] ?? doc.type;
        jsonld["@id"] = doc.uri; //Notre URI décrivant la ressource
    }

    //Logic of edge case if we should map value
    private static shouldIncludeValue(value: unknown): boolean {
        if (this.hasValue(value) && this.isNotEmpty(value) && this.isNotEmptyArray(value)) {
            return true;
        }
        return false;
    }

    private static isNotEmpty(value: unknown): boolean {
        if (value !== "" && value !== "undefined" && value !== "null") {
            return true;
        }
        return false;
    }

    private static hasValue(value: unknown): boolean {
        if (value !== undefined && value !== null) {
            return true;
        }
        return false;
    }

    private static isNotEmptyArray(value: unknown): boolean {
        //if not an array, ret
        if (!Array.isArray(value)) {
            return true;
        }
        //if it's an array, chceck lenght if > 0
        if (Array.isArray(value) && value.length > 0) {
            return true;
        }
        return false;
    }

    //How to assign value, can allow recursion of subschema
    private static assignValue(
        jsonld: Record<string, unknown>,
        property: string,
        value: unknown,
        ontology: CompatibleOntologiesEnum,
        depth: number
    ): void {
        const handlePropertyValue = (val: unknown) => {
            //détection des entités Mongo populées
            if (typeof val === "object" && val && "uri" in val && "type" in val && depth < this.maxDepth) {
                //  - génération récursive du JSON-LD
                return JSONLDBuilder.build(val as MinimalDocument, ontology, depth + 1);
            } else return val;
        };
        let result;
        //If array handle each
        if (Array.isArray(value)) {
            result = value.map(handlePropertyValue);
        } else result = handlePropertyValue(value);

        //  - choix entre embed ou référence
        //  - traitement particulier de certains types

        jsonld[property] = result;
    }
}
