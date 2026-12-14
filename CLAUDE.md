# Network Sims — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. Built from the Network+ (V9)
section of the owner's objectives doc (N10-009), read 14 December 2026 and unchanged.

## What this is

A static dashboard (`index.html`) of 17 Network+ practice sims, some single pages at the root, some in their own folders with their
pictures and answer keys. `sim-common.js` draws the "Back to Dashboard" bar (`--simhub-h` holds its height);
`cwp-easier-reading.js` is the program's Easier reading button (shared key `cwp-easier-reading`; the dashboard, Device Info CLI Lab
and the Wi-Fi planner have their own, on the same key). `images/` holds STP Switches' pictures; `vendor/` the Wi-Fi planner's Tailwind,
Font Awesome and Inter. The answer key PDFs, the `.docx`, the `.pkt` and `VLSM-CIDR Exercise Answer Key.htm` (a Word export, saved as
UTF-16) are the instructor's documents. GitHub Pages serves `main`.

The two RAID sims (`STP Troubleshooting Simulation/RAIDConfig.html`, `RAIDTroubleshooting.html`) are A+ Core 1 material, older copies
of the Core 1 Sims' RAID labs; whether they stay here is the owner's call (asked 14 December 2026).

## AAA contrast, footer, phones, outside code, alt text and faults (14 December 2026)

The owner, 14 December 2026: "Yes, start on Network Sims" (the accreditation fixes, after CySA+, Security+, Core 1 and Core 2 Sims).
The edit scripts (built from a snapshot of `main` at 206bbc9) are in the owner's private repo, `network-sims-aaa/`.

- **Contrast.** Each changed page has `<style id="aaa-contrast">` just before `</head>`. The bright blues (#007bff, #007acc, #1a73e8,
  #4a90e2, #3182ce) are deep blue #0b4a8c (VLSM's #1e4e8c), the bright greens #14532d, the reds #a3161a: same hues, white lettering
  over 7:1. A setting that can't be changed (the WAP's boxes, a shut port's settings) is dark lettering on silver with a dashed edge,
  never faded; STP Switches' devices aren't faded either. Before: 252 of 2,686 first-view runs under the floor (64 of them the Wi-Fi
  planner's, its Tailwind not loading) and 138 kinds after presses (35 the planner's); after: none of about 2,500, desk and phone, and
  none over every press.
- **Footer.** `<footer id="cwp-footer">` with the program's full wording at the end of every sim (`<style id="cwp-footer-style">`). The
  dashboard, Device Info CLI Lab and the Wi-Fi planner already carried it. Firewall ACL's own note about the sim is an
  `<aside class="sim-note">`.
- **Easier reading** on the 14 sims that had none.
- **Phones.** Four pages had no viewport line (a phone drew them at desk width, shrunk): Network Performance, Network Routing
  Simulation and both RAID sims. Device Placement, STP Switches and STP Troubleshooting were locked to the window's height and cut off
  their device list, Submit or console: they scroll on a phone now. Switch Port Configuration's four switches (1,480px) sit two by two in
  their own scrolling area, cables drawn inside it (the whole page scrolled sideways, on a laptop too); STP Switches' drawing keeps 820px
  in its own area (narrower, devices sat on the VLAN bands); tables (Firewall ACL, VLSM) scroll in their own area; RAID Troubleshooting's
  600px server becomes two columns of bays; Routing Table's mode switch goes under the title.
- **Outside code.** STP Switches took six pictures from img.icons8.com: drawn ones are in `images/`. The Wi-Fi planner (the same page as
  Core 1 Sims') took Tailwind's play script, Font Awesome and Inter: all three are in `vendor/`, as on Core 1; rebuild the Tailwind file
  from the repository root after changing the page's classes with `npx tailwindcss@3.4.19 -c tools/tailwind/tw.config.js -i
  tools/tailwind/tw.in.css -o vendor/wifi-planner-tailwind.css --minify`.
- **Alt text and text versions.** Network Performance's two dashboards (the data the questions are answered from) each have "Read
  this dashboard as text" under the picture; Network Troubleshooting's nine cable tests (no alt at all) each have "Read this as text",
  described, not diagnosed; Network Routing's diagram is written out; the building, topology and layout pictures describe what they show.
- **Keyboard.** Network Troubleshooting's nine devices and Network Routing's three routers were empty boxes on a picture, so the sims
  couldn't be started without a mouse: they are buttons now, named. STP Switches' and Device Placement's close crosses are buttons.
- **Faults fixed.** Device Placement: the range extender's passphrase point came free (it read the Access Point Name box, which showed
  the WAP's passphrase at start-up), and a device dropped on a filled spot was lost until Reset All. RAID Troubleshooting: Submit said
  "Correct!" with nothing done (a failed drive matched its own specs), a wrong spare could never be taken out, and about one issue in
  thirteen had no failed drive. RAID Configuration: a drive moved out of a bay left it unlabelled. Network Routing Simulation: a route
  typed into a router and closed was marked wrong at Check Score, and Reset Router and Reset All were undone the next time a router
  opened. STP Troubleshooting: what was typed was written into the console as page code. VLSM: the celebration fell over the page
  forever, thicker each press, even with reduced motion (it is a 5-second burst now, none with reduced motion). Switch Port
  Configuration: ports set wrong were shown by red alone (now ringed and listed in words). Firewall ACL's tab said "Security+".

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`verify/all.sh` runs them all over `verify/pages.txt` and the dashboard and exits non-zero on any failure. The same tools as CySA+,
Security+, Core 1 and Core 2 Sims (see their CLAUDE.md for how each works and was calibrated), each serving `.htm` as a page (the VLSM
answer key had been sent as a download, stopping every tool), plus:
- `twcheck.mjs`: every class on the Wi-Fi planner styled, no page errors, Font Awesome and Inter loaded, nothing fetched from outside.
- `netdrive.mjs`: the faults above, driven on the real pages, and AAA measured in the windows only a drag, a drop or a filled-in form
  reaches (Device Placement's WAP, extender, firewall and results windows; RAID's spares in bays and drive reports; the router window;
  a cable test with its text open; VLSM's exam tip; Switch Port's results and a shut port's window; both dashboards as text; STP
  Switches' terminal and console). Calibrated: the pages before the fix fail 36 checks, every fault among them.

## Known, not changed (for the owner)

- Drag and drop doesn't work on phones (Device Placement, both RAID sims, the Wi-Fi planner), as on the other sim sites.
- Content questions listed in the 14 December report: Firewall ACL's question 4 against its Part 2 answer; Device Placement's rule 2
  source (192.169.0.1/24) and the SSH rule from ANY; Network Routing's picture against Routers A and B's tables; STP Switches' fix
  (`spanning-tree vlan`) shown as creating the VLANs; STP Troubleshooting's single link where the ticket says redundant uplinks, and its
  last hint naming the command; Network Performance's revised picture highlighting the answer to question 2, and "workstation" for a
  public address; "Show Solution" buttons that give the answers.
