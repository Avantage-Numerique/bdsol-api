import sanitizeHtml from "sanitize-html";

export class Html {
    public static sanitizeRemoveHtml(raw: string) {
        return sanitizeHtml(raw, this.noHtmlConfig());
    }

    public static noHtmlConfig(): sanitizeHtml.IOptions {
        return {
            allowedTags: [],
            disallowedTagsMode: "discard",
            allowedAttributes: {},
            selfClosing: [],
            allowedSchemes: [],
            allowedSchemesByTag: {},
            allowedSchemesAppliedToAttributes: [],
            allowProtocolRelative: true,
            enforceHtmlBoundary: false,
            allowedIframeHostnames: [],
            allowedIframeDomains: [],
            allowIframeRelativeUrls: false,
        };
    }
}
