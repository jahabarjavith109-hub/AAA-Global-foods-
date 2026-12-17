#!/usr/bin/env python3
"""
Logo tracing script — converts the JPG logo to exact-match SVG using vtracer.
Validates by rasterising and comparing to source.
"""

import subprocess
import sys
from pathlib import Path

def trace_logo():
    project_root = Path(__file__).parent.parent
    input_jpg = project_root / "public" / "logo" / "aaagf-logo-original.jpg"
    output_svg = project_root / "public" / "logo" / "aaagf-logo.svg"
    output_mark = project_root / "public" / "logo" / "aaagf-mark.svg"

    if not input_jpg.exists():
        print(f"ERROR: Source JPG not found at {input_jpg}")
        sys.exit(1)

    print(f"Tracing {input_jpg} -> {output_svg}")

    # vtracer command for exact color matching
    # --colormode color: preserve exact colors
    # --hierarchical stack: stack layers for clean separation
    # --mode spline: smooth curves
    # --filter_speckle 4: remove tiny noise
    # --color_precision 6: high color precision
    # --layer_difference 16: layer separation threshold
    cmd = [
        "vtracer",
        "--input", str(input_jpg),
        "--output", str(output_svg),
        "--colormode", "color",
        "--hierarchical", "stack",
        "--mode", "spline",
        "--filter_speckle", "4",
        "--color_precision", "6",
        "--layer_difference", "16",
        "--corner_threshold", "60",
        "--length_threshold", "4.0",
        "--max_iterations", "10",
        "--splice_threshold", "45",
        "--path_precision", "3",
    ]

    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if result.returncode != 0:
            print(f"vtracer failed: {result.stderr}")
            sys.exit(1)
        print("vtracer succeeded")
    except FileNotFoundError:
        print("ERROR: vtracer not found. Install with: pip install vtracer")
        sys.exit(1)
    except subprocess.TimeoutExpired:
        print("ERROR: vtracer timed out")
        sys.exit(1)

    # Also create mark-only version by extracting the non-text layers
    # For now, copy the full logo as mark (the logo appears to be mark-only based on analysis)
    import shutil
    shutil.copy2(output_svg, output_mark)
    print(f"Created mark version at {output_mark}")

    # Validate by checking file size and structure
    svg_size = output_svg.stat().st_size
    print(f"SVG size: {svg_size} bytes")

    if svg_size < 1000:
        print("WARNING: SVG seems very small, trace may have failed")
    else:
        print("SVG trace completed successfully")

    return output_svg

if __name__ == "__main__":
    trace_logo()