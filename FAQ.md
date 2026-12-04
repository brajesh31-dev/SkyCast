# SkyCast questions and answers

## Weather and interface

**What does SkyCast show?** Current weather for a provider-matched city. The card contains location, browser date, rounded Celsius temperature, and the first condition.

**Why does 15 °C sometimes show a cold photo?** A raw value of 14.6 °C rounds to 15 °C. The style changes at a raw 15 °C.

**Can I choose Fahrenheit or see historical weather?** The request uses metric and the interface has a single current result. See the [roadmap](ROADMAP.md) for possible future work.

**Why is the date different from the searched city?** The application uses the browser's timezone. It does not convert the date using provider timezone metadata.

## Installation and configuration

**Why is there a key field?** The public bundle carries no shared key. The field supplies the visitor's credential for the existing OpenWeather call.

**Does an Actions secret keep an embedded key confidential?** The build process can read a secret, but the browser receives any value compiled into the bundle. See [security](SECURITY.md).

**How do I check a city without making a provider call?** Run the mocked Jest suite or intercept the provider request locally with a synthetic fixture.

**Why do I need the Pages prefix?** The project site is under `/SkyCast/`. Asset URLs have to resolve from that project subdirectory.

## Maintenance and privacy

**Does SkyCast remember my city?** The mounted component holds results and drafts. It does not write them to browser storage. The browser and providers have independent logging behavior.

**Why does npm audit report build dependencies?** The lockfile includes the legacy build and test toolchain. A finding requires evaluating how the package is used, even when the output consists of static files.

**Can I get credit for an older change?** Supply project-specific evidence showing file changes, dates and authorship. See the [contribution report](CONTRIBUTION_REPORT.md) for scope.

See [support](SUPPORT.md) for reporting and [development](docs/developer-guide.md) for a local workflow.
