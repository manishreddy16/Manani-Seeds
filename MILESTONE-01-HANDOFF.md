# Milestone 01 Handoff: Foundation Cleanup

This milestone is limited to careful foundation cleanup. Do not redesign the website or begin the full visual rebuild. Preserve the existing React/TypeScript/Vite architecture, product data, brand identity, and good reusable UI components.

## Required decisions

1. Preserve every existing verified company statistic exactly. The current values in `src/data/site.ts` are 50,000+ Farmers Served, 12,500+ Acres Cultivated, 98% Germination Confidence, and 6+ Years of Experience. Do not alter values, suffixes, labels or icons without independent verification.
2. Remove the complete Story section, including its home-page mounting and any Story-specific navigation link if one exists. Remove Story-only implementation/data only after checking references. The Story component uses shared media map entries and shared UI, so do not remove shared media utilities or assets merely because Story uses them.
3. Remove unused SeedField 3D code and Three.js-related dependencies only after verifying no active code depends on them. At inspection time `src/components/three/SeedField.tsx` had no imports from source; it is the only source file importing `@react-three/fiber` and `three`. `@react-three/drei` had no source references. Recheck the whole repository before removal.
4. Enforce light mode only. Do not add dark mode, a theme toggle, or system theme switching.
5. Preserve the existing architecture, product data, brand identity and good UI components.
6. Do not redesign the website in this milestone.
7. Do not delete genuine product assets. Product pack, grain and field images are under `public/media/products/`; the full original public directory is outside this handoff ZIP and remains untouched in the project.
8. Do not introduce unnecessary features or backend functionality.

## Scope and safeguards

Make only the foundation changes needed to complete the above cleanup. Keep product routes and product catalog behavior intact. Verify references before removing dependencies or files, and retain all real product and brand assets. Large binaries were omitted from this ZIP; use the inventory to locate them in the original repository. Do not infer asset deletion from its absence in this archive.

The complete source tree and package lockfile are included to support a precise reference check. The inventory documents public asset paths and their original sizes.
