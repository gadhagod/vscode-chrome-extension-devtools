import * as vscode from "vscode";

interface ManifestPropertyDocumentation {
    description: string;
    url: string;
}

const manifestPropertyDocs = new Map<string, ManifestPropertyDocumentation>([
    ["manifest_version", {
        description: "Specifies the Chrome extension manifest file format version. Chrome Manifest V3 uses 3.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/manifest-version",
    }],
    ["name", {
        description: "The extension name displayed in Chrome and the Chrome Web Store.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/name",
    }],
    ["version", {
        description: "The extension version string. It must contain one to four dot-separated integers.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/version",
    }],
    ["description", {
        description: "A plain text description of the extension.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/description",
    }],
    ["permissions", {
        description: "Lists Chrome extension API permissions requested by the extension.",
        url: "https://developer.chrome.com/docs/extensions/reference/permissions-list",
    }],
    ["host_permissions", {
        description: "Lists host match patterns for sites the extension can access.",
        url: "https://developer.chrome.com/docs/extensions/develop/concepts/match-patterns",
    }],
    ["action", {
        description: "Defines the extension toolbar action, including popup, icon, and title.",
        url: "https://developer.chrome.com/docs/extensions/reference/api/action",
    }],
    ["background", {
        description: "Defines the extension service worker for background tasks in Manifest V3.",
        url: "https://developer.chrome.com/docs/extensions/develop/concepts/service-workers",
    }],
    ["content_scripts", {
        description: "Declares JavaScript or CSS files to inject into matching web pages.",
        url: "https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts",
    }],
    ["icons", {
        description: "Defines extension icon files used by Chrome.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/icons",
    }],
    ["options_page", {
        description: "Specifies an HTML page for extension options.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/options-page",
    }],
    ["web_accessible_resources", {
        description: "Declares packaged resources that web pages or other extensions can access.",
        url: "https://developer.chrome.com/docs/extensions/reference/manifest/web-accessible-resources",
    }],
]);

function getManifestPropertyAtPosition(document: vscode.TextDocument, position: vscode.Position): string | undefined {
    if (document.languageId !== "json" && document.languageId !== "jsonc") {
        return undefined;
    }

    const fileName = document.fileName.replace(/\\/g, "/");
    if (!fileName.endsWith("/manifest.json")) {
        return undefined;
    }

    const range = document.getWordRangeAtPosition(position, /"[^"]+"/);
    if (!range) {
        return undefined;
    }

    const quotedWord = document.getText(range);
    const property = quotedWord.slice(1, -1);
    return manifestPropertyDocs.has(property) ? property : undefined;
}

export function registerManifestHoverProvider(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.languages.registerHoverProvider(
            [
                { language: "json", pattern: "**/manifest.json" },
                { language: "jsonc", pattern: "**/manifest.json" },
            ],
            {
                provideHover(document, position) {
                    const property = getManifestPropertyAtPosition(document, position);
                    if (!property) {
                        return undefined;
                    }

                    const docs = manifestPropertyDocs.get(property);
                    if (!docs) {
                        return undefined;
                    }

                    const markdown = new vscode.MarkdownString();
                    markdown.appendMarkdown(`**${property}**\n\n`);
                    markdown.appendText(docs.description);
                    markdown.appendMarkdown(`\n\n[Chrome extension documentation](${docs.url})`);

                    return new vscode.Hover(markdown);
                },
            }
        )
    );
}
