# Notes for Playroom

These notes started with Studio on 0.13.0. Studio now consumes the unmodified 0.14.0 package. The drawing editor uses the released coordinate conversion, movement, range inspection and frame comparison helpers. Studio supplies the part handles, gesture rules, layout history and game behavior.

## Responsive measurement

Switching from a wide preview to 390 CSS pixels produced “ResizeObserver loop completed with undelivered notifications” in Playwright WebKit. Connected measures its root and changes its aspect ratio. Reserving the two ratios in Studio with a container query before measurement cleared the error on the same journey. This is a reproduction in Studio, not an isolated diagnosis of the library. A useful upstream regression case would resize one connected view repeatedly across its breakpoint and record errors and focus retention.

## Matching controls

The final wide gear button is absent in the tall frame. The final four tall hive cells are absent in the wide frame. Studio builds a union of both sets of keys and keeps routes on the project. In 0.14.0, `compareFrames` reports the mismatch for **Check fit**. The alternative list remains valuable even for matching frames because an author can move two controls on top of one another.

## Editable artwork

The Bloom Box petals, Sky Lift supports and Hive Mind bee started inside larger pieces of SVG. Studio splits those particular drawings into layers in [parts.js](../src/parts.js). Distinct keys for movable elements in future starter files would let downstream editors skip that step. The early checks on Reef Revue also caught an overlap between Magic and the linked picture in the tall frame. Moving the picture down about 20 drawing units cleared it across the slider range.

## Content and focus

Some layers use a caption, others show an icon or number inside SVG. Studio changes the accessible label and adds a visible badge where there is no caption. A documented secondary label slot with fitting and collision handling would reduce the need to decorate generated DOM. A host hook for extra link information could also preserve destination names through redraws without looking up the rendered button.

## Packaging

Keep the data contract independent of asset rights. A tiny starter made only of plain shapes cleared for redistribution would let other consumers test imports and exports without copying the private sample art.
