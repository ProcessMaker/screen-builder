import mitt from "mitt";

export const formEvents = mitt();

function hostBus() {
  if (typeof window === "undefined") {
    return undefined;
  }
  return window.ProcessMaker && window.ProcessMaker.EventBus;
}

export function emitApp(event, payload) {
  formEvents.emit(event, payload);
  const bus = hostBus();
  if (!bus) {
    return;
  }
  if (typeof bus.$emit === "function") {
    bus.$emit(event, payload);
  } else if (typeof bus.emit === "function") {
    bus.emit(event, payload);
  }
}

export function onApp(event, handler) {
  formEvents.on(event, handler);
  const bus = hostBus();
  if (bus && typeof bus.$on === "function") {
    bus.$on(event, handler);
  } else if (bus && typeof bus.on === "function") {
    bus.on(event, handler);
  }
  return () => {
    formEvents.off(event, handler);
    if (bus && typeof bus.$off === "function") {
      bus.$off(event, handler);
    } else if (bus && typeof bus.off === "function") {
      bus.off(event, handler);
    }
  };
}
