#!/usr/bin/env python3
"""
Brand logo fetcher — downloads SVG logos from official sources.
Run after tracing the company logo.
"""

import asyncio
import aiohttp
import json
from pathlib import Path
from urllib.parse import urljoin, urlparse
import re

# Brand logo sources — official URLs where SVGs are known to exist
BRAND_LOGO_SOURCES = {
    # Nestlé brands
    "nestle-kitkat": [
        "https://www.kitkat.com/themes/custom/kitkat/logo.svg",
        "https://www.nestle.com/sites/default/files/2023-09/kitkat-logo.svg",
    ],
    "nestle-maggi": [
        "https://www.maggi.in/sites/default/files/2020-01/05_Maggi.svg",
        "https://www.maggi.com/themes/custom/maggi/logo.svg",
    ],
    "nestle-coffee-mate": [
        "https://www.goodnes.com/themes/custom/goodnes/logo.svg",
    ],
    "nestle-milo": [
        "https://www.milo.com/themes/custom/milo/logo.svg",
    ],
    "nestle-nescafe-classic": [
        "https://www.nescafe.com/themes/custom/nescafe/logo.svg",
    ],
    "nestle-nescafe-original": [
        "https://www.nescafe.com/themes/custom/nescafe/logo.svg",
    ],
    "nestle-nescafe-matinal": [
        "https://www.nescafe.com/themes/custom/nescafe/logo.svg",
    ],
    "nestle-nescafe-tradicao": [
        "https://www.nescafe.com/themes/custom/nescafe/logo.svg",
    ],
    "nestle-nescafe-3in1": [
        "https://www.nescafe.com/themes/custom/nescafe/logo.svg",
    ],
    "nestle-nescafe-rtd": [
        "https://www.nescafe.com/themes/custom/nescafe/logo.svg",
    ],
    "nestle-milo-rtd": [
        "https://www.milo.com/themes/custom/milo/logo.svg",
    ],

    # Mars brands
    "mars-snickers": [
        "https://www.snickers.com/themes/custom/snickers/logo.svg",
    ],
    "mars-bounty": [
        "https://www.bounty.com/themes/custom/bounty/logo.svg",
    ],
    "mars-5gum": [
        "https://www.5gum.com/themes/custom/5gum/logo.svg",
    ],
    "mars-orbit": [
        "https://www.orbitbrand.com/themes/custom/orbit/logo.svg",
    ],
    "mars-extra": [
        "https://cdn.extra.com/hybris/new_ui_ux/logo/eXtra-logo.svg",
    ],
    "mars-pringles": [
        "https://www.pringles.com/themes/custom/pringles/logo.svg",
    ],

    # Mondelez
    "mondelez-toblerone": [
        "https://images.ctfassets.net/fqji69vdivd1/121BT3RuqVSczqN5XnvtKu/f4fd741eb2dbd543748cceb8f6c3a6a3/toblerone.svg",
        "https://images.ctfassets.net/fqji69vdivd1/3DwTZBgZ89VZSdMP14qywm/40f72b99dee51f74b986075f35b1477f/toblerone-shadowed-logo.svg",
    ],

    # PepsiCo
    "pepsico-quaker": [
        "https://www.quakeroats.com/themes/custom/quaker/logo.svg",
    ],

    # Bragg
    "bragg-acv": [
        "https://scdn.speedsize.com/a7aee1ac-7726-4fe5-9d4d-5d442c13dc61/www.bragg.com/cdn/shop/files/bragg-logo-svg_100x.svg",
    ],
}

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "brands"

async def fetch_logo(session: aiohttp.ClientSession, brand_id: str, urls: list[str]) -> bool:
    """Try each URL until one works."""
    for url in urls:
        try:
            async with session.get(url, timeout=aiohttp.ClientTimeout(total=30)) as resp:
                if resp.status == 200:
                    content = await resp.read()
                    # Validate it's actually SVG
                    if content.strip().startswith(b'<svg') or content.strip().startswith(b'<?xml'):
                        output_path = OUTPUT_DIR / f"{brand_id}.svg"
                        output_path.write_bytes(content)
                        print(f"✓ {brand_id}: downloaded from {url} ({len(content)} bytes)")
                        return True
                    else:
                        print(f"✗ {brand_id}: {url} returned non-SVG content")
                else:
                    print(f"✗ {brand_id}: {url} returned {resp.status}")
        except Exception as e:
            print(f"✗ {brand_id}: {url} failed - {e}")
    return False

async def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    connector = aiohttp.TCPConnector(limit=5)
    timeout = aiohttp.ClientTimeout(total=30)

    async with aiohttp.ClientSession(connector=connector, timeout=timeout) as session:
        tasks = [
            fetch_logo(session, brand_id, urls)
            for brand_id, urls in BRAND_LOGO_SOURCES.items()
        ]
        results = await asyncio.gather(*tasks)

    success_count = sum(results)
    total_count = len(BRAND_LOGO_SOURCES)
    print(f"\nCompleted: {success_count}/{total_count} logos downloaded")

    # Create a manifest
    manifest = {
        brand_id: {"downloaded": success, "source": "official"}
        for (brand_id, _), success in zip(BRAND_LOGO_SOURCES.items(), results)
    }
    (OUTPUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2))
    print(f"Manifest written to {OUTPUT_DIR / 'manifest.json'}")

if __name__ == "__main__":
    asyncio.run(main())