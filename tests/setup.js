process.env.TZ = "America/Toronto";

if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = () => ({
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false;
    }
  });
}

const eventBusStub = {
  $on() {},
  $off() {},
  $emit() {},
  on() {},
  off() {},
  emit() {}
};

const processMakerStub = {
  user: { lang: "en" },
  EventBus: eventBusStub,
  screen: {
    cacheEnabled: false,
    cacheTimeout: 0,
    mode: "editor"
  }
};

if (typeof global !== "undefined") {
  global.ProcessMaker = global.ProcessMaker || processMakerStub;
  if (!global.ProcessMaker.EventBus) {
    global.ProcessMaker.EventBus = eventBusStub;
  }
}

if (typeof window !== "undefined") {
  window.ProcessMaker = window.ProcessMaker || processMakerStub;
  if (!window.ProcessMaker.EventBus) {
    window.ProcessMaker.EventBus = eventBusStub;
  }
}
