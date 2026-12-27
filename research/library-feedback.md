# Notes for Playroom

These are follow-up ideas from a downstream consumer. Studio uses the unmodified 0.13.0 package. No library patch is required to run it.

## Responsive measurement

Switching from a wide preview to 390 CSS pixels produced “ResizeObserver loop completed with undelivered notifications” in Playwright WebKit. Connected measures its root and changes its aspect ratio. Reserving the two ratios in Studio with a container query before measurement cleared the error on the same journey. This is a reproduction in Studio, not an isolated diagnosis of the library. A useful upstream regression case would resize one connected view repeatedly across its breakpoint and record errors and focus retention.

## Matching controls

The final wide gear is absent in the tall frame. The final four tall hive cells are absent in the wide frame. Studio builds a union of both sets of keys and keeps routes on the project. A helper that reports keys unique to each frame could help authors spot this before exporting. The alternative list remains valuable even for matching frames because a user can move two controls on top of one another.

## Content and focus

Some layers use a caption, others show an icon or number inside SVG. Studio changes the accessible label and adds a visible badge where there is no caption. A documented secondary label slot with fitting and collision handling would reduce the need to decorate generated DOM. A host hook for extra link information could also preserve destination names through redraws without looking up the rendered button.

## Packaging

Keep the data contract independent of asset rights. A tiny starter made only of plain shapes cleared for redistribution would let other consumers test imports and exports without copying the private sample art.
