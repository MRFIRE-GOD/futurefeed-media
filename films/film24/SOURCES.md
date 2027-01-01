# film24 — "One tiny update crashed 8.5 million computers at once" (CrowdStrike outage, 19 July 2024)

Every line of the narration, checked on 1 Jan 2027:

| Line | Fact | Sources |
|---|---|---|
| Friday morning, 8.5 million computers crash | Faulty update pushed Fri 19 July 2024 04:09 UTC; Microsoft estimated ~8.5 million Windows devices affected (<1 % of all Windows PCs) | TechCrunch 20 Jul 2024 (Microsoft blog by David Weston); Bloomberg 20 Jul 2024; Wikipedia "2024 CrowdStrike-related IT outages" |
| Airports, banks, hospitals, TV news off air | Airlines grounded, banks (Chase, BofA, Wells Fargo, Capital One…), hospitals (Mass General Brigham, Memorial Sloan Kettering), Sky News could not broadcast live | Wikipedia (citing Reuters/AP/BBC); TechTarget "Explaining the largest IT outage in history" |
| Not a hacker, a safety update | A content configuration update for CrowdStrike's Falcon security sensor, not a cyberattack | CrowdStrike Remediation Hub statement; Computer Weekly |
| Software lives deep inside Windows | The Falcon kernel driver loads from an early phase of system boot; a crash there takes down the whole system (blue screen) | The Hacker News on CrowdStrike's RCA (Aug 2024); CrowdStrike Channel File 291 RCA (6 Aug 2024) |
| 21 slots, code expects 20 | The IPC template type defined 21 input fields, the sensor's Content Interpreter expected only 20 → out-of-bounds memory read → crash | CrowdStrike Channel File 291 Root Cause Analysis (6 Aug 2024); The Hacker News; TechTarget "CrowdStrike details errors that led to mass IT outage" |
| Restart, blue screen (boot loop) | Affected machines crashed on boot repeatedly | Wikipedia; TechTarget |
| Australia first on a Friday afternoon, then Europe | 04:09 UTC = 2:09 pm AEST in Sydney, 5:09 am BST in London | Time-zone conversion of the 04:09 UTC push time |
| Thousands of flights cancelled; boarding passes by hand | 5,078 flights cancelled worldwide that day; handwritten boarding passes issued in India | Wikipedia (citing Cirium, Indian press) |
| Hospitals call off surgeries; some 911 lines go dead | Mass General Brigham cancelled non-emergency procedures; MSK postponed procedures needing anaesthesia; New Hampshire 911 down, other states disrupted | Wikipedia (citing AP/Reuters) |
| 78 minutes later the file is pulled | Reverted at 05:27 UTC (78 minutes) | CIO Dive "flawed update 78 minutes"; Wikipedia |
| Crashed PCs can't fix themselves; safe mode, delete one file, by hand, for days | Fix: boot into Safe Mode / recovery, delete C-00000291*.sys, manually per machine, "expected to take days" | CrowdStrike Remediation Hub; Wikipedia |
| Biggest US companies lose ~$5.4 billion | Fortune 500 (excluding Microsoft) ≈ $5.4 bn in losses (Parametrix estimate) | Wikipedia; Fortune 20 Jul 2024 |
| $10 Uber Eats voucher, blocked as fraud | CrowdStrike sent $10 Uber Eats gift cards to partners/teammates; Uber flagged them as fraud "because of high usage rates", codes showed "canceled by the issuing party" | TechCrunch 24 Jul 2024 (CrowdStrike spokesperson Kevin Benacci); Engadget; Windows Central |

Links:
- https://techcrunch.com/2024/07/20/microsoft-says-8-5m-windows-devices-were-affected-by-crowdstrike-outage/
- https://techcrunch.com/2024/07/24/crowdstrike-offers-a-10-apology-gift-card-to-say-sorry-for-outage
- https://thehackernews.com/2024/08/crowdstrike-reveals-root-cause-of.html
- https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf
- https://www.wikiwand.com/en/articles/CrowdStrike_incident
- https://www.ciodive.com/news/crowdstrike-flawed-update-78-minutes/722160/
- https://techtarget.com/whatis/feature/Explaining-the-largest-IT-outage-in-history-and-whats-next
- https://www.engadget.com/crowdstrike-offers-a-10-uber-eats-card-to-say-sorry-before-pulling-the-offer-172605510.html

Characters are generic cartoon people (no likeness); no company logos are shown (the crash screen is a generic drawing).
