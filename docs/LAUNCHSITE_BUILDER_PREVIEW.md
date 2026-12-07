# LaunchSite builder preview: layouts and separate pages

This is a tested preview, not a production release. No database schema change,
external AI provider use, production data access, Commerce, or checkout changes
are included. Do not deploy against shared production preview credentials as
a substitute for a suitably isolated preview.

## Build a site

- In the creation wizard, choose a visual direction and then one of six layouts:
  Classic, Conversion, Showcase, Editorial, Portfolio, or Directory.
- In the site editor, use **Design** to switch layouts, set how Home sections
  are arranged, or return to the layout's recommended order. Your explicit
  section order, existing copy, images, and branding are preserved on a layout
  switch unless you ask to use the recommended order.
- Use **Pages** to start with About, Services, Gallery, FAQ, Contact, or a
  blank page. Give it a title, web address, original text, and any website
  sections to reuse. Move pages up/down to change navigation order. Up to
  eight additional pages are supported.
- Select Home or a page in **Preview page**. Save, then use **Publish saved
  pages** to make additional page additions, edits, or removals visible.
  Existing Home edits retain LaunchSite’s established live-on-save behavior
  on an already published site. Shared sections use the current saved website
  copy; page title, custom text, slug, and section selection wait for publish.

## Compatibility and validation

- Settings use the existing JSON field; records without pages keep their
  single-page behavior. Draft and published page lists are separated server
  side. Both platform and active custom domains use `/pages/<slug>`. Unknown
  or nonpublic pages return 404; top-level shop, payment and receipt paths
  remain distinct.
- Browser validation at phone width used a synthetic local site and database:
  opened the real editor, checked six layout choices, added and previewed a
  custom page, saved and reloaded it, confirmed its public URL returned 404,
  published, and followed its navigation link signed out. No production
  account or secrets were used. The full test suite covers publish permissions,
  site ownership, legacy previews, payment isolation, and renderer behavior.
- Validate isolated hosting/domain behavior and the final exact revision
  before any public release. No existing powered site has been changed.
