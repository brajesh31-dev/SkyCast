# Accessibility in SkyCast

SkyCast's accessibility objective is to support a basic city lookup using text, keyboard navigation, and assistive technology while keeping the existing visual layout.

## Current behavior

| Area | Behavior | Check |
| --- | --- | --- |
| Document | English language and main content region | Inspect landmarks and document language |
| City input | Programmatic city name | Check browser accessibility tree |
| Credential field | Visible associated label and masked value | Tab and inspect announced label |
| Keyboard | Enter submits and Tab moves focus | Verify both input paths |
| Focus | Visible outline for keyboard focus | Inspect against all weather photos |
| Errors | Status region receives actionable text | Trigger 401 or 404 under a screen reader |
| Motion | Short original transition disabled for reduced motion | Emulate the preference |
| Weather | Temperature and condition visible as text | Verify meaning independent of background |

## Manual test procedure

1. Start with the [local installation](INSTALLATION.md) and widen the viewport enough to see the baseline.
2. Tab to the city field and credential field. Verify there is a visible indicator and no keyboard trap.
3. Submit with Enter. Read the status or results in document order using the screen reader.
4. Repeat at a narrow viewport, 200% zoom, and with a reduced-motion preference.
5. Compare text against all three photographs. File observed contrast failures with the state and viewport.

## Known limitations

The website has no explicit busy indicator or dedicated onscreen submit button. A successful search does not automatically move focus to the result. Actual contrast depends on the photograph and viewport, so this statement makes no full conformance claim. See [interface design](docs/ui-design.md) and [support](SUPPORT.md) for reporting instructions.
