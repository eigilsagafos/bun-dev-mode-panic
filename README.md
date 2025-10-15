# Bun dev mode crash

1. Run `bun dev`
2. Open http://localhost:3000/
3. Comment out line 8 in App.tsx (`sharpModule = await import("sharp");`)
4. Refresh browser. You shold see this error `ReferenceError: __VALUE_SET_IN_BUILD_DEFINE__ is not defined`
5. Re-enable line 8 in App.tsx. This should cause bun to crash `Missing internal precomputed line count`
