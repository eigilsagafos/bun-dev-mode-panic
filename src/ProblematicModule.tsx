let sharpModule;
if (typeof window === "undefined") {
  sharpModule = await import("sharp");
}

// __APP_BASE_PATH__ would be replaced at build time by bun
const APP_BASE_PATH =
  process.env.NODE_ENV === "production" ? "" : __APP_BASE_PATH__;

export function ProblematicModule() {
  return (
    <div className="api-tester">
      <button className="send-button">Send</button>
    </div>
  );
}
