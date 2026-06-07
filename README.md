# VSCode Chrome Extension Developer Tools
![](https://img.shields.io/visual-studio-marketplace/d/aaravb.chrome-extension-developer-tools) ![](https://img.shields.io/visual-studio-marketplace/i/aaravb.chrome-extension-developer-tools) \
VSCode support for Chrome extension development. 
[View on Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=aaravb.chrome-extension-developer-tools).

## Features
* Initialize chrome extensions in VSCode.
* Package chrome extensions in VSCode.
* Webpack integrations.
* `manifest.json` documentation through hovers.

## Commands
### Chrome Extension: Create New
* Description: Creates a new Chrome extension (opens a webview for parameters).
* ID: `chrome-extension-developer-tools.create`

### Chrome Extension: Watch Files
* Description: Uses webpack to watch extension files.
* ID: `chrome-extension-developer-tools.watch`

### Chrome Extension: Build Files
* Description: Uses webpack to package Chrome extension for publishing.
* ID: `chrome-extension-developer-tools.build`

## Valid `manifest.json` example

Chrome extension manifests must be valid JSON. Use colons (`:`) between keys and
values, commas between properties, and define each top-level property only once.

```json
{
  "manifest_version": 3,
  "name": "Test Extension",
  "version": "1.0.0",
  "description": "A Chrome extension.",
  "permissions": ["activeTab", "storage"],
  "host_permissions": ["https://example.com/*"],
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  },
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "background": {
    "service_worker": "background.js"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"]
    }
  ]
}
```
