let sharpModule;
if (typeof window === "undefined") {
  sharpModule = await import("sharp");
}

export { sharpModule };
