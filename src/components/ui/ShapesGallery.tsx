import type { SVGProps } from "react";

export interface ShapeProps extends SVGProps<SVGSVGElement> {
  className?: string;
  size?: number | string;
  fill?: string;
}

/**
 * Standard SVG wrapper for Shapes Gallery assets.
 * Default viewBox is "0 0 256 256" matching the Shapes Gallery design standard.
 */
function SvgBase({
  children,
  className = "",
  size = 256,
  fill = "currentColor",
  ...props
}: ShapeProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill={fill}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={size ? { width: size, height: size } : undefined}
      {...props}
    >
      {children}
    </svg>
  );
}

/* =========================================================================
   1. AGRONOMIC & BOTANICAL SILHOUETTES
   ========================================================================= */

/**
 * Sprouting Botanical Double-Arch (Shape #44)
 * Two sweeping organic arcs meeting in a central crown.
 * Perfect for agricultural hero compositions and crop vitality themes.
 */
export function ShapeHeroPlant({ className = "", size = 280, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M28 0c55.228 0 100 44.772 100 100C128 44.772 172.772 0 228 0h28v156c0 55.228-44.772 100-100 100h-56C44.772 256 0 211.228 0 156V0Z" />
    </SvgBase>
  );
}

/**
 * Botanical Leaf & Petal Blossom (Shape #02)
 * Four curved quadrant leaves forming an organic flora silhouette.
 * Superb backdrop element behind agricultural imagery.
 */
export function ShapeBotanicalBloom({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M228 0c-55.228 0-100 44.772-100 100V0H0v28c0 55.228 44.772 100 100 100H0v128h28c55.228 0 100-44.772 100-100v100h128v-28c0-55.228-44.772-100-100-100h100V0Z" />
    </SvgBase>
  );
}

/**
 * Bio-Nutrient 4-Leaf Clover (Shape #49)
 * Balanced biomorphic clover with curved central node and organic lobes.
 * Excellent for bio-stimulants, organic nutrition, and soil health.
 */
export function ShapeBioClover({ className = "", size = 240, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M160 0c17.397 0 31.551 13.883 31.989 31.174l.022 1.652c.431 17.017 14.146 30.732 31.163 31.163l1.652.022C242.117 64.449 256 78.603 256 96c0 17.673-14.327 32-32 32 17.673 0 32 14.327 32 32 0 17.397-13.883 31.551-31.174 31.989l-1.652.022c-17.017.431-30.732 14.146-31.163 31.163l-.022 1.652C191.551 242.117 177.397 256 160 256c-17.673 0-32-14.327-32-32 0 17.673-14.327 32-32 32-17.397 0-31.551-13.883-31.99-31.174l-.02-1.652c-.432-17.017-14.147-30.732-31.164-31.163l-1.652-.022C13.883 191.551 0 177.397 0 160c0-17.673 14.327-32 32-32-17.673 0-32-14.327-32-32 0-17.397 13.883-31.551 31.174-31.99l1.652-.02c17.017-.432 30.732-14.147 31.163-31.164l.022-1.652C64.449 13.883 78.603 0 96 0c17.673 0 32 14.327 32 32 0-17.673 14.327-32 32-32m-32 64c0 35.346-28.654 64-64 64 35.346 0 64 28.654 64 64 0-35.346 28.654-64 64-64-35.346 0-64-28.654-64-64" />
    </SvgBase>
  );
}

/**
 * Organic Leaf Blade & Seed Arc (Shape #21)
 * Upward curved leaf blade meeting in sharp agronomic tips.
 */
export function ShapeLeafBlade({ className = "", size = 240, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 28c0 55.228-44.772 100-100 100h100Zm128 128c0 55.228-44.772 100-100 100h-28V156c0 55.228-44.772 100-100 100H0V0h256v28c0 55.228-44.772 100-100 100h100Z" />
    </SvgBase>
  );
}

/**
 * Organic Clover Arch Cutout (Shape #28)
 * Bold asymmetrical curved arch with a smooth circular inner cutout.
 * Great for section corner anchor elements.
 */
export function ShapeOrganicArch({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M156 0c55.228 0 100 44.772 100 100v156H100C44.772 256 0 211.228 0 156V0ZM80 80c0 53.019 42.981 96 96 96 0-53.019-42.981-96-96-96" />
    </SvgBase>
  );
}

/**
 * Smooth Organic Pebble / Soil Cluster (Shape #60)
 * Soft rounded multifaceted organic cluster with inner circle.
 */
export function ShapeOrganicPebble({ className = "", size = 240, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M108 0c11.046 0 20 8.954 20 20 0-11.046 8.954-20 20-20h58c27.614 0 50 22.386 50 50v58c0 11.046-8.954 20-20 20 11.046 0 20 8.954 20 20v58c0 27.614-22.386 50-50 50h-58c-11.046 0-20-8.954-20-20 0 11.046-8.954 20-20 20H50c-27.614 0-50-22.386-50-50v-58c0-11.046 8.954-20 20-20-11.046 0-20-8.954-20-20V50C0 22.386 22.386 0 50 0Zm20 100c-15.464 0-28 12.536-28 28s12.536 28 28 28 28-12.536 28-28-12.536-28-28-28" />
    </SvgBase>
  );
}

/**
 * 8-Petal Scalloped Rosette (Shape #48)
 * Radiating agronomic flower / seedhead silhouette.
 */
export function ShapeRosetteBloom({ className = "", size = 250, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 0c19.68 0 36.04 14.213 39.377 32.934 15.597-10.879 37.217-9.36 51.133 4.556s15.434 35.535 4.556 51.132C241.787 91.96 256 108.32 256 128s-14.213 36.04-32.935 39.377c10.879 15.597 9.361 37.217-4.555 51.133s-35.536 15.434-51.133 4.555C164.04 241.787 147.68 256 128 256s-36.041-14.213-39.378-32.935c-15.597 10.879-37.216 9.361-51.132-4.555s-15.435-35.536-4.556-51.133C14.213 164.04 0 147.68 0 128s14.213-36.04 32.934-39.378c-10.878-15.597-9.36-37.216 4.556-51.132s35.535-15.435 51.132-4.556C91.96 14.213 108.32 0 128 0" />
    </SvgBase>
  );
}

/* =========================================================================
   2. FLOWING FIELD WAVES & CURVED LANDSCAPES
   ========================================================================= */

/**
 * Concentric Agricultural Field Waves (Shape #04)
 * Rhythmic terrace curve layers evoking contour ploughing and farmland strata.
 */
export function ShapeFieldWave({ className = "", size = 280, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 128c70.692 0 128 57.308 128 128h-64c0-35.346-28.654-64-64-64s-64 28.654-64 64H0c0-70.692 57.308-128 128-128M256 0c0 70.692-57.308 128-128 128S0 70.692 0 0h64c0 35.346 28.654 64 64 64s64-28.654 64-64Z" />
    </SvgBase>
  );
}

/**
 * Undulating Wave Quadrant (Shape #03)
 * Flowing dual-wave curve quadrant evoking liquid fertilizers and irrigation.
 */
export function ShapeUndulatingWave({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 192c-35.346 0-64 28.654-64 64H0c0-70.692 57.308-128 128-128Zm128-64c0 70.692-57.308 128-128 128v-64c35.346 0 64-28.654 64-64ZM128 64c-35.346 0-64 28.654-64 64H0C0 57.308 57.308 0 128 0ZM256 0c0 70.692-57.308 128-128 128V64c35.346 0 64-28.654 64-64Z" />
    </SvgBase>
  );
}

/**
 * Asymmetrical Wave Flow (Shape #05)
 * Dynamic asymmetrical undulating wave with quadrant corner anchor.
 */
export function ShapeAsymmetricWave({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M0 128c70.692 0 128 57.308 128 128H64c0-35.346-28.654-64-64-64Zm256 64c-35.346 0-64 28.654-64 64h-64c0-70.692 57.308-128 128-128ZM128 0c0 70.692-57.308 128-128 128V64c35.346 0 64-28.654 64-64Zm64 0c0 35.346 28.654 64 64 64v64c-70.692 0-128-57.308-128-128Z" />
    </SvgBase>
  );
}

/**
 * Sweeping Dual Curved Quadrants (Shape #50)
 * Modern aerodynamic dual wave arcs meeting across diagonal corners.
 */
export function ShapeDualQuadrant({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M0 0c70.692 0 128 57.308 128 128S70.692 256 0 256Zm256 256c-70.692 0-128-57.308-128-128S185.308 0 256 0Z" />
    </SvgBase>
  );
}

/**
 * Harmonic Wave Ripple (Shape #40)
 * Fluid undulating water/nutrient absorption wave.
 */
export function ShapeHarmonicRipple({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 128c70.692 0 128 57.308 128 128H151.883c-2.071-35.693-31.67-64-67.883-64s-65.812 28.307-67.883 64H0c0-70.692 57.308-128 128-128M104.117 0c2.071 35.694 31.67 64 67.883 64s65.812-28.306 67.883-64H256c0 70.692-57.308 128-128 128S0 70.692 0 0Z" />
    </SvgBase>
  );
}

/* =========================================================================
   3. TECHNICAL PRECISION & MANUFACTURING RIGOUR
   ========================================================================= */

/**
 * Precision Coordinate Crosshair Compass (Shape #08)
 * Bold technical crosshair compass denoting ISO testing, laboratory verification, and chemical formulation accuracy.
 */
export function ShapeLabCompass({ className = "", size = 250, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M112 32H54.627L128 105.373 201.373 32H144V0h112v112h-32V54.627L150.627 128 224 201.373V144h32v112H144v-32h57.373L128 150.627 54.627 224H112v32H0V144h32v57.373L105.373 128 32 54.627V112H0V0h112Z" />
    </SvgBase>
  );
}

/**
 * Faceted Crystal Octagon (Shape #07)
 * Crystalline geometric faceted silhouette symbolizing mineral salts, granular fertilizers, and synthesis.
 */
export function ShapeCrystalOctagon({ className = "", size = 250, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M256 64v64h-63.5L160 95l-32-31-32 31-32.5 33h.5l64 64v64H64.5L32 223 0 192V64L64 0h128Zm0 128v64h-63.5L160 223l-32-31v-64h64Z" />
    </SvgBase>
  );
}

/**
 * Precision Orbital Rings (Shape #24)
 * Concentric orbital circles with central nutrient core denoting formulation balance and assay purity.
 */
export function ShapeOrbitalRings({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 0c70.692 0 128 57.308 128 128s-57.308 128-128 128S0 198.692 0 128 57.308 0 128 0m0 32c-53.02 0-96 42.98-96 96 0 53.019 42.98 96 96 96 53.019 0 96-42.981 96-96 0-53.02-42.981-96-96-96m0 80c8.837 0 16 7.163 16 16s-7.163 16-16 16-16-7.163-16-16 7.163-16 16-16" />
    </SvgBase>
  );
}

/* =========================================================================
   4. GLOBAL LOGISTICS, INFRASTRUCTURE & ARCHITECTURAL CURVES
   ========================================================================= */

/**
 * Industrial Arch Curve & Portal (Shape #58)
 * Architectural arched loop symbolizing logistics pipelines, shipping portals, and facility engineering.
 */
export function ShapeArchGateway({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M180 0c41.974 0 76 34.026 76 76v180h-48V76c0-15.464-12.536-28-28-28s-28 12.536-28 28v104c0 41.974-34.026 76-76 76S0 221.974 0 180V0h48v180c0 15.464 12.536 28 28 28s28-12.536 28-28V76c0-41.974 34.026-76 76-76" />
    </SvgBase>
  );
}

/**
 * Modern Portal Gateway with Core (Shape #14)
 * Arched frame with central spherical aperture.
 */
export function ShapePortalFrame({ className = "", size = 250, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M92 72c50.81 0 92 41.19 92 92s-41.19 92-92 92-92-41.19-92-92 41.19-92 92-92M256 0v256h-72V72H0V0Z" />
    </SvgBase>
  );
}

/**
 * Bold Quarter-Circle Architectural Curve (Shape #68)
 * Clean modern quadrant arch with thick structural profile.
 */
export function ShapeQuarterCurve({ className = "", size = 260, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M256 156c0 55.228-44.772 100-100 100H0V100C0 44.772 44.772 0 100 0h156ZM106 16c-49.706 0-90 40.294-90 90v44c0 49.706 40.294 90 90 90h44c49.706 0 90-40.294 90-90v-44c0-49.706-40.294-90-90-90Z" />
    </SvgBase>
  );
}

/**
 * Squircle Architectural Frame (Shape #39)
 * Rounded square with inner organic clover aperture.
 */
export function ShapeSquircleWindow({ className = "", size = 250, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M206 0c27.614 0 50 22.386 50 50v156c0 27.614-22.386 50-50 50H50c-27.614 0-50-22.386-50-50V50C0 22.386 22.386 0 50 0Zm-78 64c0 35.346-28.654 64-64 64 35.346 0 64 28.654 64 64 0-35.346 28.654-64 64-64-35.346 0-64-28.654-64-64" />
    </SvgBase>
  );
}

/**
 * Curved Quadrant Propeller (Shape #54)
 * 4-blade curved quadrant propeller evoking turbine agitation, mixing and motion.
 */
export function ShapeQuadrantPropeller({ className = "", size = 250, ...props }: ShapeProps) {
  return (
    <SvgBase className={className} size={size} {...props}>
      <path d="M128 128c0 70.692-57.308 128-128 128 0-70.692 57.308-128 128-128m0 0c70.692 0 128 57.308 128 128-70.692 0-128-57.308-128-128M0 0c70.692 0 128 57.308 128 128C57.308 128 0 70.692 0 0m256 0c0 70.692-57.308 128-128 128C128 57.308 185.308 0 256 0" />
    </SvgBase>
  );
}
