export function detectTabSwitch(callback){
  if (typeof window !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        callback("TAB_SWITCH_DETECTED");
      }
    });
  }
}