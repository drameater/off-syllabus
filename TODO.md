# To do

## Check the LOTS Project link (by 2027-01-03)

On 2026-12-20, https://lots-project.com/ went offline. Its domain stopped returning a web address between about 03:00 and 08:00 EST. The site was still offline at 19:45 EST.

**Check:**

1. Open https://lots-project.com/ in a browser.
2. Run `dig +short @1.1.1.1 lots-project.com A`. An empty result means the site is still offline.

**If it is back online:** delete this item.

**If it is still offline:** change the link in `README.md` (Cybersecurity → Living off the Land) to the archived copy:

- Current: `- [LOTS Project](https://lots-project.com/) - Living Off Trusted Sites; ...`
- Archived copy (2026-10-06): https://web.archive.org/web/20261006184331/https://lots-project.com/

The Internet Archive rate-limits automated requests, so the build may not get a preview image for the archived copy. The card would then show "No image available".

**What we found on 2026-12-20:**

- There is no shutdown notice. The maintainer, mrd0x, still links to lots-project.com from https://mrd0x.com.
- The domain is registered until 2027-11-12, with no hold status. Its mail records still work; only its web address records are gone.
- The author's other site, filesec.io, lost its web records at the same time. This suggests a hosting or DNS lapse, not a planned move.
- There is no official mirror or new domain. LOTS never had its own GitHub repository.
