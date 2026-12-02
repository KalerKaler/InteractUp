# Scroll Ring Study

An isolated, dependency-free prototype of the Launch Pad scroll sequence. It does not import or modify the production React app.

## Run it

From this directory, start a static server:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Expected interaction

1. Scroll down until the Launch Pad scene reaches the top of the viewport.
2. The text and ring composition pins in place while the document continues to scroll naturally.
3. Scroll position drives the ring's scale and rotation. It grows to a peak, then settles to its normal size as the sequence ends.
4. At the end of the scroll range, the same stage returns to absolute/document positioning at the end of its spacer. Scrolling farther moves it away normally.
5. Scroll upward to reverse the motion. No wheel events are intercepted and the page body is never locked.
6. With reduced motion enabled, the long scroll segment and motion are removed.

The section provides about 2.2 viewport-heights of scroll-controlled travel on desktop. On small screens the composition stacks and growth is capped so the ring stays within the viewport.

## Implementation notes

- `index.html` is a separate Launch Pad test scene with the ring and adjacent copy.
- `styles.css` defines the standalone visual style and the three stage positions: normal at entry, `position: fixed` while scroll progress is between 0 and 1, then absolute at the section's end.
- `main.js` maps document scroll progress to ring scale and rotation with `requestAnimationFrame`; it never calls `preventDefault`, changes `body` overflow, or calls `scrollTo`.

## Why this is separate

The production `LaunchPadSection` currently passes a two-second `useScrollLock` state into a timer-driven ring animation. That freezes body scroll and does not connect ring scale/rotation to the scroll distance. This prototype tests the desired pinned sequence independently. Wait for visual approval before porting it into `src/`.
