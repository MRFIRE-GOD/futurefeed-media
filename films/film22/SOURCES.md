# film22 — "Half a second saved millions of computers" (the XZ Utils backdoor, 2021–2024)

Every line of narration, checked 2026-12-30:

| Narration | Source |
|---|---|
| He noticed logins over SSH taking much more CPU / time; `ssh nonexistant@localhost` 0.299 s before vs 0.807 s after (≈ half a second); `sshd -h` 0.01 s vs 0.5 s; posted 29 March 2024 | Andres Freund, oss-security mailing list, 29 Mar 2024 — https://openwall.com/lists/oss-security/2024/03/29/4 |
| Andres Freund = PostgreSQL developer at Microsoft, found it during routine micro-benchmarking (delay ~500–600 ms) | TechSpot — https://www.techspot.com/news/102456-linux-could-have-brought-down-backdoor-found-widely.html ; Wikipedia "XZ Utils backdoor" — https://en.wikipedia.org/wiki/XZ_Utils_backdoor |
| XZ Utils = a compression tool in most Linux distributions; backdoor could open "a secret door to millions of servers across the internet" | Wikipedia (above); Insurance Journal / Bloomberg, 8 Apr 2024 — https://www.insurancejournal.com/news/national/2024/04/08/768370.htm |
| "an unpaid hobby project" (Lasse Collin, maintainer, 8 Jun 2022) | Russ Cox, "Timeline of the xz open source attack" — https://research.swtch.com/xz-timeline |
| Jia Tan's first patch Oct 2021; hundreds of contributions over ~2 years; promoted to co-maintainer (added to the GitHub org Oct 2022, named maintainer Nov 2022) | research.swtch.com/xz-timeline ; Kaspersky Securelist — https://securelist.com/xz-backdoor-story-part-2-social-engineering/112476/ |
| Other (likely fake) accounts pressured the maintainer; June 2022 message: "Progress will not happen until there is new maintainer." | Securelist (above); research.swtch.com/xz-timeline (Jigar Kumar emails, Apr–Jun 2022) |
| Backdoor in xz 5.6.0 (24 Feb 2024) and 5.6.1 (9 Mar 2024), hidden in binary test files | research.swtch.com/xz-timeline ; The Intercept — https://theintercept.com/2024/04/03/linux-hack-xz-utils-backdoor/ |
| Only someone holding a specific (Ed448) private key could use it | Wikipedia "XZ Utils backdoor" |
| It had reached test/development versions (Fedora Rawhide + 40 beta, Debian testing/unstable, openSUSE Tumbleweed…), not stable releases; caught before wide deployment | TechSpot (above); research.swtch.com/xz-timeline ; Insurance Journal (above) |
| Distros rolled back / removed it (Debian back to 5.4.5 on 28 Mar, Red Hat warning 29 Mar); CVE-2024-3094, CVSS 10 | research.swtch.com/xz-timeline ; Wikipedia |
| "We got unreasonably lucky here" — Andres Freund | Insurance Journal / Bloomberg (above) |
| Jia Tan is likely a fictitious identity; who was behind it is still unknown (suspected state backing, never confirmed) | Securelist (above); Nextgov — https://www.nextgov.com/cybersecurity/2024/04/linux-backdoor-was-long-con-possibly-nation-state-support-experts-say/395511/ ; Wikipedia |

Characters are generic cartoon people (no likeness). No company logos. "Jia Tan" is shown as a faceless hooded figure because it was an online identity, not a known person.
