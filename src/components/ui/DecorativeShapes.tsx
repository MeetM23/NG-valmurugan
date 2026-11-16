import type { SVGProps } from "react";
import {
  ShapeHeroPlant,
  ShapeBotanicalBloom,
  ShapeBioClover,
  ShapeLeafBlade,
  ShapeOrganicArch,
  ShapeOrganicPebble,
  ShapeRosetteBloom,
  ShapeFieldWave,
  ShapeUndulatingWave,
  ShapeAsymmetricWave,
  ShapeDualQuadrant,
  ShapeHarmonicRipple,
  ShapeLabCompass,
  ShapeCrystalOctagon,
  ShapeOrbitalRings,
  ShapeArchGateway,
  ShapePortalFrame,
  ShapeQuarterCurve,
  ShapeSquircleWindow,
  ShapeQuadrantPropeller,
} from "./ShapesGallery";

export * from "./ShapesGallery";

export interface ShapeProps extends SVGProps<SVGSVGElement> {
  className?: string;
  size?: number | string;
}

/**
 * OrganicBlob1 -> Mapped to Shapes Gallery #44 (Sprouting Botanical Double-Arch)
 * Authentic vector design from Shapes Gallery with sweeping botanical curves.
 */
export function OrganicBlob1({ className = "", size = 280, ...props }: ShapeProps) {
  return <ShapeHeroPlant className={className} size={size} {...props} />;
}

/**
 * OrganicBlob2 -> Mapped to Shapes Gallery #28 (Organic Clover Arch Cutout)
 * Authentic vector design from Shapes Gallery with curved arch and circular aperture.
 */
export function OrganicBlob2({ className = "", size = 260, ...props }: ShapeProps) {
  return <ShapeOrganicArch className={className} size={size} {...props} />;
}

/**
 * ConcentricArcs -> Mapped to Shapes Gallery #24 (Precision Orbital Concentric Rings)
 * Authentic vector design from Shapes Gallery for laboratory precision and global connectivity.
 */
export function ConcentricArcs({ className = "", size = 260, ...props }: ShapeProps) {
  return <ShapeOrbitalRings className={className} size={size} {...props} />;
}

/**
 * GeoCrossGrid -> Mapped to Shapes Gallery #08 (Precision Coordinate Compass)
 * Authentic vector design from Shapes Gallery for ISO quality control and analytical rigour.
 */
export function GeoCrossGrid({ className = "", size = 250, ...props }: ShapeProps) {
  return <ShapeLabCompass className={className} size={size} {...props} />;
}

/**
 * ContourWaves -> Mapped to Shapes Gallery #04 (Agricultural Field Waves)
 * Authentic vector design from Shapes Gallery evoking terrace farmland and soil contours.
 */
export function ContourWaves({ className = "", size = 280, ...props }: ShapeProps) {
  return <ShapeFieldWave className={className} size={size} {...props} />;
}

/**
 * GeometricAccent -> Mapped to Shapes Gallery #07 (Faceted Crystal Octagon)
 * Authentic vector design from Shapes Gallery for mineral salts and chemical geometry.
 */
export function GeometricAccent({ className = "", size = 250, ...props }: ShapeProps) {
  return <ShapeCrystalOctagon className={className} size={size} {...props} />;
}

/**
 * FloatingRing -> Mapped to Shapes Gallery #39 (Squircle Architectural Window)
 * Authentic vector design from Shapes Gallery with rounded squircle and inner clover.
 */
export function FloatingRing({ className = "", size = 240, ...props }: ShapeProps) {
  return <ShapeSquircleWindow className={className} size={size} {...props} />;
}

/**
 * BotanicalLeafArc -> Mapped to Shapes Gallery #21 (Botanical Leaf Blade)
 * Authentic vector design from Shapes Gallery symbolizing crop growth and agronomic yield.
 */
export function BotanicalLeafArc({ className = "", size = 240, ...props }: ShapeProps) {
  return <ShapeLeafBlade className={className} size={size} {...props} />;
}

/**
 * WaveSectionDivider -> Preserved smooth transition wave for section dividers.
 */
export function WaveSectionDivider({
  className = "",
  flip = false,
  fill = "currentColor",
  ...props
}: ShapeProps & { flip?: boolean; fill?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
    >
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="block w-full h-8 sm:h-12 lg:h-16"
        fill={fill}
        {...props}
      >
        <path d="M0,0 C320,55 580,64 780,38 C980,12 1100,28 1200,48 L1200,64 L0,64 Z" />
      </svg>
    </div>
  );
}
