import type { ChaseSnapshot, ChaseStation } from "./types";
import { ChaseDetectProvider } from "./players";
let chaseSnapshot: ChaseSnapshot = {
  devices: {
    active: "buds",
    carry: "hand",
    owned: { vehicle: 1, portable: 1, buds: 1 },
    canShop: true,
    vehicle: {
      installed: false,
      netId: 44,
      canInstall: true,
      canControl: true,
    },
    shop: [
      {
        device: "vehicle",
        item: "ssw_vehicle_receiver",
        label: "Dash Receiver",
        price: 2500,
      },
      {
        device: "portable",
        item: "ssw_portable_radio",
        label: "Field Radio",
        price: 1200,
      },
      {
        device: "buds",
        item: "ssw_signalbuds",
        label: "Signalbuds",
        price: 850,
      },
    ],
    tunedStationId: 2,
    placedNearby: [
      {
        netId: 1201,
        stationId: 2,
        frequency: 921,
        label: "SOFT SPOT",
        ownerName: "Cleo",
        quality: 0.86,
      },
    ],
    canPlace: true,
  },
  viewer: {
    name: "Chase",
    isPolice: true,
    canCreate: true,
    canOperate: true,
    voiceReady: true,
    isHost: false,
    isCoHost: false,
    call: { state: "idle" },
  },
  stations: [
    {
      id: 1,
      name: "Chase Radio",
      tagline: "For the ones still out.",
      frequency: 987,
      power: "low",
      isPublic: true,
      stage: "live",
      live: true,
      micLive: false,
      listeners: 24,
      battery: 78,
      showTitle: "The midnight detour",
      hostName: "Chase",
      canManage: true,
      canWithdraw: true,
      balance: 1250,
      vehicleNetId: 44,
      mode: "dj",
      cohostNames: [],
      nowPlaying: {
        id: "track:1",
        trackId: 1,
        provider: "youtube",
        title: "Midnight Drive",
        duration: 212,
        startedAt: Math.floor(Date.now() / 1000) - 84,
        paused: false,
        offsetSeconds: 84,
      },
      queue: [
        {
          id: 1,
          provider: "youtube",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          title: "Midnight Drive",
          duration: 212,
        },
        {
          id: 2,
          provider: "soundcloud",
          url: "https://soundcloud.com/senora/after-hours",
          title: "After hours (edit)",
          duration: 287,
        },
      ],
      autoplay: false,
      musicVolume: 1,
      pendingCall: null,
      pendingCalls: [],
      caller: null,
    },
    {
      id: 2,
      name: "SOFT SPOT",
      tagline: "A little less noise.",
      frequency: 921,
      power: "low",
      isPublic: true,
      stage: "live",
      live: true,
      micLive: true,
      listeners: 12,
      battery: 91,
      showTitle: "After hours, together",
      hostName: "Cleo",
      canManage: false,
      canWithdraw: false,
      mode: "autonomous",
      cohostNames: ["Milo"],
      nowPlaying: {
        provider: "youtube",
        title: "Slow lights over Vespucci",
        duration: 245,
        startedAt: Math.floor(Date.now() / 1000) - 60,
      },
    },
    {
      id: 3,
      name: "EASTSIDE",
      tagline: "From the block, to the city.",
      frequency: 1043,
      power: "high",
      isPublic: true,
      stage: "ready",
      live: false,
      micLive: false,
      listeners: 0,
      battery: 64,
      showTitle: "Eastside exchange",
      hostName: "Vince",
      canManage: false,
      canWithdraw: false,
      mode: "dj",
      cohostNames: [],
      nowPlaying: null,
    },
  ],
  mine: null,
  tunedStationId: 2,
  requests: [
    {
      id: 3,
      stationId: 1,
      senderName: "Cleo",
      kind: "song",
      message: "Midnight Drive for everyone heading home after a late shift.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      status: "pending",
      createdAt: Date.now() - 45000,
    },
    {
      id: 1,
      stationId: 1,
      senderName: "Jules",
      kind: "request",
      message:
        "Send some love to everyone finishing the late shift at Hayes tonight.",
      status: "pending",
      createdAt: Date.now() - 120000,
    },
    {
      id: 2,
      stationId: 1,
      senderName: "Milo",
      kind: "advertisement",
      message:
        "Bike meet at the canals. Roll through after midnight. Everyone welcome.",
      status: "pending",
      createdAt: Date.now() - 240000,
    },
  ],
  cartridges: [
    {
      id: "station-ident",
      name: "Senora ident",
      description: "Your signature on the air.",
      duration: 5,
    },
    {
      id: "intermission",
      name: "Intermission",
      description: "A short intermission cue.",
      duration: 8,
    },
  ],
  config: {
    stationPrice: 15000,
    maxTip: 5000,
    frequencyMin: 880,
    frequencyMax: 1080,
    currency: "$",
    powerModes: [
      { id: "low", label: "Local", range: 1200 },
      { id: "high", label: "Citywide", range: 3000 },
    ],
    requestMaxLength: 240,
    music: {
      enabled: true,
      providers: { youtube: true, soundcloud: true },
      maxQueue: 50,
      maxDurationSeconds: 3600,
      minDurationSeconds: 5,
    },
    calls: {
      enabled: true,
      ringSeconds: 30,
      maxPending: 5,
      acceptKey: "Y",
      declineKey: "U",
    },
    speech: { enabled: true, hud: true },
    talk: { command: "senoratalk", key: "CAPITAL" },
  },
  crew: [
    { source: 14, name: "Cleo", memberId: 1, online: true },
    { source: 0, name: "Milo", memberId: 2, online: false },
  ],
  voiceReady: true,
  speech: {
    local: {
      mode: "idle",
      talking: false,
      micOpen: false,
      transmitting: false,
    },
    receiver: {
      stationId: 2,
      stationName: "SOFT SPOT",
      frequency: 921,
      hostName: "Cleo",
      hostSource: 14,
      talking: false,
    },
  },
};
chaseSnapshot.mine = { ...chaseSnapshot.stations[0] };
let chaseNextCallId = 100;
let chaseOutgoingCallTimer: number | undefined;
let chaseIncomingCallTimer: number | undefined;
let chaseCallExpiryTimer: number | undefined;

function ChasePreviewPublishSnapshot() {
  const chaseMine = chaseSnapshot.mine;
  if (chaseMine)
    chaseSnapshot.stations = chaseSnapshot.stations.map((chaseStation) =>
      chaseStation.id === chaseMine.id ? { ...chaseMine } : chaseStation,
    );
  chaseSnapshot.serverTime = Math.floor(Date.now() / 1000);
  ChasePreviewSpeech();
  window.postMessage(
    { type: "chase_bootleg:snapshot", data: structuredClone(chaseSnapshot) },
    "*",
  );
}

function ChasePreviewSyncCallQueue() {
  const chaseMine = chaseSnapshot.mine;
  if (!chaseMine) return;
  const chaseNow = Math.floor(Date.now() / 1000);
  const chaseQueue = (chaseMine.pendingCalls || []).filter(
    (chaseCall) => chaseCall.expiresAt > chaseNow,
  );
  chaseMine.pendingCalls = chaseQueue.map((chaseCall) => ({
    ...chaseCall,
    ringSeconds: chaseCall.expiresAt - chaseNow,
  }));
  chaseMine.pendingCall = chaseMine.pendingCalls[0] || null;
  const chaseHead =
    chaseSnapshot.viewer.isHost && chaseMine.micLive && !chaseMine.caller
      ? chaseMine.pendingCall
      : null;
  window.postMessage(
    {
      type: "chase_bootleg:incomingCall",
      data: chaseHead
        ? {
            ...chaseHead,
            stationId: chaseMine.id,
            stationName: chaseMine.name,
            queueCount: chaseQueue.length,
            acceptKey: chaseSnapshot.config.calls?.acceptKey || "Y",
            declineKey: chaseSnapshot.config.calls?.declineKey || "U",
          }
        : null,
    },
    "*",
  );
  window.clearTimeout(chaseCallExpiryTimer);
  chaseCallExpiryTimer = undefined;
  if (chaseQueue.length)
    chaseCallExpiryTimer = window.setTimeout(
      () => {
        ChasePreviewSyncCallQueue();
        ChasePreviewPublishSnapshot();
      },
      Math.max(
        1,
        (Math.min(...chaseQueue.map((chaseCall) => chaseCall.expiresAt)) -
          Date.now() / 1000) *
          1000,
      ),
    );
}

function ChasePreviewClearStationCalls() {
  window.clearTimeout(chaseIncomingCallTimer);
  chaseIncomingCallTimer = undefined;
  const chaseMine = chaseSnapshot.mine;
  if (!chaseMine) return;
  chaseMine.pendingCalls = [];
  chaseMine.caller = null;
  ChasePreviewSyncCallQueue();
}

function ChasePreviewEndOutgoingCall() {
  window.clearTimeout(chaseOutgoingCallTimer);
  chaseOutgoingCallTimer = undefined;
  const chaseCall = chaseSnapshot.viewer.call;
  chaseSnapshot.viewer.call = { state: "idle" };
  window.postMessage(
    { type: "chase_bootleg:callState", data: { ...chaseCall, state: "ended" } },
    "*",
  );
}

function ChasePreviewSpeech() {
  const chaseMine = chaseSnapshot.mine;
  const chaseTuned = chaseSnapshot.stations.find(
    (chaseStation) => chaseStation.id === chaseSnapshot.tunedStationId,
  );
  chaseSnapshot.speech = {
    local:
      chaseMine?.micLive && chaseSnapshot.viewer.isHost
        ? {
            mode: "idle",
            talking: false,
            micOpen: true,
            transmitting: false,
            role: "host",
            stationId: chaseMine.id,
            stationName: chaseMine.name,
            frequency: chaseMine.frequency,
            hostName: chaseMine.hostName,
          }
        : { mode: "idle", talking: false, micOpen: false, transmitting: false },
    receiver:
      chaseTuned && chaseTuned.id !== chaseMine?.id
        ? {
            stationId: chaseTuned.id,
            stationName: chaseTuned.name,
            frequency: chaseTuned.frequency,
            hostName: chaseTuned.hostName,
            hostSource: 14,
            talking: false,
          }
        : null,
  };
}
function ChasePreviewPlaced(payload: Record<string, unknown>) {
  const chaseNetId = Number(payload.placedNetId ?? payload.netId);
  const chasePlaced = chaseSnapshot.devices?.placedNearby?.find(
    (chaseItem) => chaseItem.netId === chaseNetId,
  );
  if (!chasePlaced) throw new Error("That radio is no longer nearby.");
  return chasePlaced;
}
function ChasePreviewRefreshPlace() {
  const chaseDevices = chaseSnapshot.devices;
  if (!chaseDevices) return;
  chaseDevices.canPlace =
    chaseDevices.owned.portable > 0 || chaseDevices.active === "portable";
}
function ChasePreviewStation(): ChaseStation {
  if (!chaseSnapshot.mine) throw new Error("Create a station first.");
  return chaseSnapshot.mine;
}
function ChasePreviewTrack(data: Record<string, unknown>) {
  const chaseUrl = String(data.url || "");
  const chaseProvider = ChaseDetectProvider(chaseUrl);
  const chaseMusic = chaseSnapshot.config.music;
  if (
    !chaseProvider ||
    !chaseMusic?.enabled ||
    !chaseMusic.providers[chaseProvider]
  )
    throw new Error("Paste a supported YouTube or SoundCloud link.");
  const chaseDuration = Number(data.duration);
  if (
    !Number.isInteger(chaseDuration) ||
    chaseDuration < chaseMusic.minDurationSeconds ||
    chaseDuration > chaseMusic.maxDurationSeconds
  )
    throw new Error("The track duration is outside this station's limits.");
  if ((chaseSnapshot.mine?.queue?.length || 0) >= chaseMusic.maxQueue)
    throw new Error("The music queue is full.");
  return {
    id: Date.now(),
    provider: chaseProvider,
    url: chaseUrl,
    title: String(data.title || chaseUrl).slice(0, 120),
    duration: chaseDuration,
  };
}
export async function ChasePreviewPost(
  endpoint: string,
  payload: Record<string, unknown>,
): Promise<unknown> {
  await new Promise((chaseResolve) => window.setTimeout(chaseResolve, 300));
  if (endpoint === "close" || endpoint === "volume" || endpoint === "talk")
    return {};
  if (endpoint === "bootstrap") return structuredClone(chaseSnapshot);
  const chaseAction = endpoint === "scan" ? "scan" : String(payload.action);
  const chaseData = (
    endpoint === "scan" ? payload : payload.data || {}
  ) as Record<string, unknown>;
  if (chaseAction === "scan") {
    const chaseFrequency = Number(chaseData.frequency);
    return {
      detected: chaseFrequency === 987 || chaseFrequency === 921,
      frequency: chaseFrequency,
      strength: 0.68,
      bearing: 62,
      uncertainty: 26,
      readings: 1,
      message:
        "Signal acquired. Move to a different location before taking another reading.",
    };
  }
  if (chaseAction === "equipDevice" && chaseSnapshot.devices) {
    const chaseDevice = String(chaseData.device) as
      "vehicle" | "portable" | "buds" | "none";
    if (!["vehicle", "portable", "buds", "none"].includes(chaseDevice))
      throw new Error("Unknown receiver.");
    if (
      chaseDevice !== "none" &&
      chaseDevice !== "vehicle" &&
      chaseSnapshot.devices.owned[chaseDevice] < 1
    )
      throw new Error("Purchase this receiver first.");
    chaseSnapshot.devices.active = chaseDevice;
    if (chaseData.carry === "hand" || chaseData.carry === "shoulder")
      chaseSnapshot.devices.carry = chaseData.carry;
    if (chaseDevice === "none") chaseSnapshot.tunedStationId = null;
  } else if (chaseAction === "installReceiver" && chaseSnapshot.devices) {
    if (chaseSnapshot.devices.owned.vehicle < 1)
      throw new Error("Purchase a Dash Receiver first.");
    chaseSnapshot.devices.vehicle.installed = true;
    chaseSnapshot.devices.vehicle.canInstall = false;
    chaseSnapshot.devices.owned.vehicle -= 1;
  } else if (chaseAction === "placeRadio" && chaseSnapshot.devices) {
    const chaseDevices = chaseSnapshot.devices;
    if (chaseDevices.owned.portable < 1 && chaseDevices.active !== "portable")
      throw new Error("You need a Field Radio to place one.");
    const chaseCarried =
      chaseDevices.active === "portable" ? chaseSnapshot.tunedStationId : null;
    const chaseStation = chaseSnapshot.stations.find(
      (chaseItem) => chaseItem.id === chaseCarried,
    );
    if (chaseDevices.active === "portable") {
      chaseDevices.active = "none";
      chaseSnapshot.tunedStationId = null;
      chaseDevices.tunedStationId = null;
    }
    chaseDevices.owned.portable = Math.max(0, chaseDevices.owned.portable - 1);
    chaseDevices.placedNearby = [
      ...(chaseDevices.placedNearby || []),
      {
        netId: 1300 + (chaseDevices.placedNearby?.length || 0),
        stationId: chaseStation?.id ?? null,
        frequency: chaseStation?.frequency ?? null,
        label: chaseStation?.name || "No station selected",
        ownerName: chaseSnapshot.viewer.name,
        quality: chaseStation ? 0.86 : null,
      },
    ];
    ChasePreviewRefreshPlace();
  } else if (chaseAction === "pickupRadio" && chaseSnapshot.devices) {
    const chasePlaced = ChasePreviewPlaced(chaseData);
    chaseSnapshot.devices.placedNearby = (
      chaseSnapshot.devices.placedNearby || []
    ).filter((chaseItem) => chaseItem.netId !== chasePlaced.netId);
    chaseSnapshot.devices.owned.portable += 1;
    ChasePreviewRefreshPlace();
  } else if (chaseAction === "tune") {
    const chaseStation = chaseSnapshot.stations.find(
      (chaseItem) =>
        chaseItem.id === chaseData.stationId ||
        chaseItem.frequency === chaseData.frequency,
    );
    if (!chaseStation?.live)
      throw new Error("No live transmission found on that frequency.");
    if (chaseData.placedNetId !== undefined) {
      const chasePlaced = ChasePreviewPlaced(chaseData);
      chasePlaced.stationId = chaseStation.id;
      chasePlaced.frequency = chaseStation.frequency;
      chasePlaced.label = chaseStation.name;
      chasePlaced.quality = 0.86;
    } else {
      chaseSnapshot.tunedStationId = chaseStation.id;
      if (chaseSnapshot.devices)
        chaseSnapshot.devices.tunedStationId = chaseStation.id;
    }
  } else if (chaseAction === "untune") {
    if (chaseData.placedNetId !== undefined) {
      const chasePlaced = ChasePreviewPlaced(chaseData);
      chasePlaced.stationId = null;
      chasePlaced.frequency = null;
      chasePlaced.label = "No station selected";
      chasePlaced.quality = null;
    } else chaseSnapshot.tunedStationId = null;
  } else if (chaseAction === "tip") {
    const chaseAmount = Number(chaseData.amount);
    if (chaseData.stationId === chaseSnapshot.mine?.id)
      throw new Error("You cannot tip your own station.");
    if (
      !Number.isInteger(chaseAmount) ||
      chaseAmount < 1 ||
      chaseAmount > chaseSnapshot.config.maxTip
    )
      throw new Error("Enter a valid whole-number tip.");
  } else if (chaseAction === "request") {
    const chaseKind = String(chaseData.kind);
    if (!["request", "song", "message", "advertisement"].includes(chaseKind))
      throw new Error("Choose a song, message or advertisement.");
    const chaseMessage = String(chaseData.message || "").trim();
    const chaseUrl =
      chaseKind === "song" ? String(chaseData.url || "") : undefined;
    if (chaseUrl !== undefined && !ChaseDetectProvider(chaseUrl))
      throw new Error("Paste a supported YouTube or SoundCloud link.");
    const chaseLength =
      Array.from(chaseMessage).length +
      (chaseUrl === undefined ? 0 : Array.from(chaseUrl).length + 1);
    if (
      (chaseKind !== "song" && chaseLength < 3) ||
      chaseLength > Math.min(240, chaseSnapshot.config.requestMaxLength)
    )
      throw new Error(
        "The message and song link must fit within the request limit.",
      );
    if (chaseData.stationId === chaseSnapshot.mine?.id)
      chaseSnapshot.requests.unshift({
        id: Date.now(),
        stationId: Number(chaseData.stationId),
        senderName: chaseSnapshot.viewer.name,
        kind: chaseKind as "request" | "song" | "message" | "advertisement",
        message: chaseMessage,
        url: chaseUrl,
        status: "pending",
        createdAt: Date.now(),
      });
  } else if (chaseAction === "callStation") {
    if (
      chaseSnapshot.viewer.isHost ||
      chaseSnapshot.viewer.isCoHost ||
      chaseSnapshot.viewer.call.state !== "idle"
    )
      throw new Error("Finish your current station microphone or call first.");
    const chaseStation = chaseSnapshot.stations.find(
      (chaseItem) => chaseItem.id === chaseData.stationId,
    );
    const chaseHeardId =
      chaseData.placedNetId !== undefined
        ? ChasePreviewPlaced(chaseData).stationId
        : chaseSnapshot.tunedStationId;
    if (
      !chaseStation?.live ||
      !chaseStation.micLive ||
      chaseHeardId !== chaseStation.id
    )
      throw new Error("Tune in to a station with an open microphone first.");
    const chaseCallId = ++chaseNextCallId;
    const chaseRingSeconds = chaseSnapshot.config.calls?.ringSeconds || 30;
    chaseSnapshot.viewer.call = {
      state: "ringing",
      callId: chaseCallId,
      stationId: chaseStation.id,
      stationName: chaseStation.name,
      queuePosition: 1,
      queueCount: 1,
      expiresAt: Math.floor(Date.now() / 1000) + chaseRingSeconds,
      ringSeconds: chaseRingSeconds,
    };
    window.clearTimeout(chaseOutgoingCallTimer);
    chaseOutgoingCallTimer = window.setTimeout(() => {
      chaseOutgoingCallTimer = undefined;
      if (
        chaseSnapshot.viewer.call.callId !== chaseCallId ||
        chaseSnapshot.viewer.call.state !== "ringing"
      )
        return;
      const chaseStillHeard =
        chaseData.placedNetId !== undefined
          ? chaseSnapshot.devices?.placedNearby?.find(
              (chaseRadio) => chaseRadio.netId === chaseData.placedNetId,
            )?.stationId
          : chaseSnapshot.tunedStationId;
      if (
        !chaseStation.live ||
        !chaseStation.micLive ||
        chaseStillHeard !== chaseStation.id
      ) {
        ChasePreviewEndOutgoingCall();
        ChasePreviewPublishSnapshot();
        return;
      }
      chaseSnapshot.viewer.call = {
        state: "onair",
        callId: chaseCallId,
        stationId: chaseStation.id,
        stationName: chaseStation.name,
      };
      window.postMessage(
        {
          type: "chase_bootleg:callState",
          data: {
            state: "onair",
            callId: chaseCallId,
            stationId: chaseStation.id,
            stationName: chaseStation.name,
          },
        },
        "*",
      );
      ChasePreviewPublishSnapshot();
    }, 2500);
  } else if (
    chaseAction === "endCall" &&
    chaseSnapshot.viewer.call.state !== "idle"
  ) {
    if (
      chaseData.callId !== undefined &&
      chaseData.callId !== chaseSnapshot.viewer.call.callId
    )
      throw new Error("That call is no longer on the line.");
    ChasePreviewEndOutgoingCall();
  } else if (chaseAction === "answerCall") {
    const chaseMine = ChasePreviewStation();
    if (
      !chaseSnapshot.viewer.isHost ||
      !chaseMine.micLive ||
      !chaseMine.live ||
      !chaseMine.canManage ||
      chaseSnapshot.viewer.canOperate === false
    )
      throw new Error("Only the primary host can answer calls.");
    if (
      typeof chaseData.accept !== "boolean" ||
      !Number.isSafeInteger(chaseData.callId) ||
      Number(chaseData.callId) < 1
    )
      throw new Error("Choose whether to accept or decline the call.");
    if (chaseData.accept && chaseMine.caller?.callId === chaseData.callId)
      return structuredClone(chaseSnapshot);
    ChasePreviewSyncCallQueue();
    const chasePending = chaseMine.pendingCalls?.find(
      (chaseCall) => chaseCall.callId === chaseData.callId,
    );
    if (!chasePending) throw new Error("That call is no longer waiting.");
    if (chaseData.accept && chaseMine.caller)
      throw new Error(
        "End the current caller before accepting another. This caller is still waiting.",
      );
    chaseMine.pendingCalls = chaseMine.pendingCalls?.filter(
      (chaseCall) => chaseCall.callId !== chasePending.callId,
    );
    if (chaseData.accept)
      chaseMine.caller = {
        name: chasePending.callerName,
        callId: chasePending.callId,
      };
    ChasePreviewSyncCallQueue();
    ChasePreviewPublishSnapshot();
  } else {
    const chaseMine = ChasePreviewStation();
    if (chaseAction === "updateStation") {
      if (!String(chaseData.name).trim())
        throw new Error("Your station needs a name.");
      Object.assign(chaseMine, chaseData);
    } else if (chaseAction === "spawnVan") {
      chaseMine.stage = "parked";
      chaseMine.vehicleNetId = 44;
    } else if (chaseAction === "storeVan") {
      chaseMine.stage = "stored";
      delete chaseMine.vehicleNetId;
    } else if (chaseAction === "deploy") {
      chaseMine.stage = "ready";
    } else if (chaseAction === "pack") {
      chaseMine.stage = "parked";
      chaseMine.live = false;
      chaseMine.micLive = false;
      chaseSnapshot.viewer.isHost = false;
      ChasePreviewClearStationCalls();
    } else if (chaseAction === "broadcast") {
      chaseMine.live = Boolean(chaseData.enabled);
      chaseMine.stage = chaseMine.live ? "live" : "ready";
      if (!chaseMine.live) {
        chaseMine.micLive = false;
        chaseSnapshot.viewer.isHost = false;
        ChasePreviewClearStationCalls();
      }
    } else if (chaseAction === "microphone") {
      if (chaseData.enabled && chaseSnapshot.viewer.call.state !== "idle")
        throw new Error("Finish your current call before joining the studio.");
      chaseMine.micLive = Boolean(chaseData.enabled);
      chaseSnapshot.viewer.isHost = chaseMine.micLive;
      window.clearTimeout(chaseIncomingCallTimer);
      chaseIncomingCallTimer = undefined;
      if (!chaseMine.micLive) {
        chaseMine.cohostNames = [];
        ChasePreviewClearStationCalls();
      } else if (!chaseMine.pendingCalls?.length && !chaseMine.caller) {
        chaseIncomingCallTimer = window.setTimeout(() => {
          chaseIncomingCallTimer = undefined;
          if (
            !chaseMine.live ||
            !chaseMine.micLive ||
            !chaseSnapshot.viewer.isHost
          )
            return;
          const chaseNow = Math.floor(Date.now() / 1000);
          chaseMine.pendingCalls = ["Jules", "Mateo", "Nora"]
            .slice(0, chaseSnapshot.config.calls?.maxPending || 5)
            .map((chaseName) => ({
              callId: ++chaseNextCallId,
              callerName: chaseName,
              createdAt: chaseNow,
              expiresAt:
                chaseNow + (chaseSnapshot.config.calls?.ringSeconds || 30),
            }));
          ChasePreviewSyncCallQueue();
          ChasePreviewPublishSnapshot();
        }, 4000);
      }
    } else if (chaseAction === "endCall") {
      if (!chaseMine.canManage)
        throw new Error("You do not manage this station.");
      const chaseCallId =
        chaseData.callId ??
        chaseMine.caller?.callId ??
        chaseMine.pendingCalls?.[0]?.callId;
      if (chaseMine.caller?.callId === chaseCallId && chaseMine.caller)
        chaseMine.caller = null;
      else if (
        chaseMine.pendingCalls?.some(
          (chaseCall) => chaseCall.callId === chaseCallId,
        )
      )
        chaseMine.pendingCalls = chaseMine.pendingCalls.filter(
          (chaseCall) => chaseCall.callId !== chaseCallId,
        );
      else throw new Error("That call is no longer on the line.");
      ChasePreviewSyncCallQueue();
      ChasePreviewPublishSnapshot();
    } else if (chaseAction === "setMode") {
      if (chaseData.mode !== "dj" && chaseData.mode !== "autonomous")
        throw new Error("Unknown station mode.");
      chaseMine.mode = chaseData.mode;
    } else if (chaseAction === "queueAdd" || chaseAction === "queueRequest") {
      const chaseQueue = chaseMine.queue || [];
      const chaseRequest =
        chaseAction === "queueRequest"
          ? chaseSnapshot.requests.find(
              (chaseItem) =>
                chaseItem.id === chaseData.requestId &&
                chaseItem.stationId === chaseMine.id &&
                chaseItem.kind === "song" &&
                chaseItem.status === "pending",
            )
          : undefined;
      if (chaseAction === "queueRequest" && !chaseRequest?.url)
        throw new Error(
          "That song request was already handled or is unavailable.",
        );
      chaseQueue.push(
        ChasePreviewTrack(
          chaseRequest ? { ...chaseData, url: chaseRequest.url } : chaseData,
        ),
      );
      if (chaseRequest) chaseRequest.status = "accepted";
      chaseMine.queue = chaseQueue;
    } else if (chaseAction === "queueMove") {
      const chaseQueue = [...(chaseMine.queue || [])];
      const chaseIndex = chaseQueue.findIndex(
        (chaseTrack) => chaseTrack.id === chaseData.trackId,
      );
      const chasePosition = Number(chaseData.position);
      if (
        chaseIndex < 0 ||
        !Number.isInteger(chasePosition) ||
        chasePosition < 1 ||
        chasePosition > chaseQueue.length
      )
        throw new Error("Choose a position within the music queue.");
      const [chaseTrack] = chaseQueue.splice(chaseIndex, 1);
      chaseQueue.splice(chasePosition - 1, 0, chaseTrack);
      chaseMine.queue = chaseQueue;
    } else if (chaseAction === "queueRemove") {
      chaseMine.queue = (chaseMine.queue || []).filter(
        (chaseTrack) => chaseTrack.id !== chaseData.trackId,
      );
    } else if (
      chaseAction === "playTrack" ||
      chaseAction === "skipTrack" ||
      chaseAction === "previousTrack"
    ) {
      if (!chaseMine.live) throw new Error("Start the broadcast first.");
      const chaseQueue = chaseMine.queue || [];
      let chaseIndex =
        chaseAction === "playTrack"
          ? chaseQueue.findIndex(
              (chaseTrack) => chaseTrack.id === chaseData.trackId,
            )
          : chaseQueue.findIndex(
              (chaseTrack) => chaseTrack.id === chaseMine.nowPlaying?.trackId,
            ) + (chaseAction === "previousTrack" ? -1 : 1);
      if (chaseAction === "previousTrack" && chaseIndex < 0)
        chaseIndex =
          chaseMine.mode === "autonomous" ? chaseQueue.length - 1 : 0;
      const chaseTrack =
        chaseQueue[
          chaseMine.mode === "autonomous" && chaseQueue.length
            ? chaseIndex % chaseQueue.length
            : chaseIndex
        ];
      chaseMine.nowPlaying = chaseTrack
        ? {
            provider: chaseTrack.provider,
            id: `track:${chaseTrack.id}`,
            trackId: chaseTrack.id,
            title: chaseTrack.title,
            duration: chaseTrack.duration,
            startedAt: Math.floor(Date.now() / 1000),
            paused: false,
            offsetSeconds: 0,
          }
        : null;
      chaseMine.autoplay = Boolean(chaseTrack);
    } else if (chaseAction === "pauseTrack") {
      if (!chaseMine.live || !chaseMine.nowPlaying?.trackId)
        throw new Error("Play a queued music track first.");
      const chasePlaying = chaseMine.nowPlaying;
      if (chaseData.paused === true && !chasePlaying.paused)
        chasePlaying.offsetSeconds = Math.max(
          0,
          Date.now() / 1000 - chasePlaying.startedAt,
        );
      if (chaseData.paused === false && chasePlaying.paused)
        chasePlaying.startedAt =
          Date.now() / 1000 - (chasePlaying.offsetSeconds || 0);
      chasePlaying.paused = chaseData.paused === true;
    } else if (chaseAction === "musicVolume") {
      const chaseVolume = Number(chaseData.volume);
      if (!Number.isFinite(chaseVolume) || chaseVolume < 0 || chaseVolume > 1)
        throw new Error("Choose a broadcast volume between zero and one.");
      chaseMine.musicVolume = chaseVolume;
    } else if (
      chaseAction === "playCartridge" ||
      chaseAction === "previewCartridge"
    ) {
      const chaseCartridge = chaseSnapshot.cartridges.find(
        (chaseItem) => chaseItem.id === chaseData.cartridgeId,
      );
      if (!chaseCartridge) throw new Error("Choose an installed cartridge.");
      if (chaseAction === "previewCartridge") {
        const chaseFiles: Record<string, string> = {
          "station-ident": "audio/chase_bootleg_ident.wav",
          intermission: "audio/chase_bootleg_intermission.wav",
        };
        window.postMessage(
          {
            type: "chase_bootleg:previewAudio",
            url: chaseFiles[chaseCartridge.id],
            title: chaseCartridge.name,
            cartridgeId: chaseCartridge.id,
            duration: chaseCartridge.duration,
            stationId: chaseMine.id,
          },
          "*",
        );
      } else {
        if (!chaseMine.live) throw new Error("Start the broadcast first.");
        chaseMine.nowPlaying = {
          id: chaseCartridge.id,
          cartridgeId: chaseCartridge.id,
          provider: "file",
          title: chaseCartridge.name,
          duration: chaseCartridge.duration,
          startedAt: Date.now() / 1000,
        };
      }
    } else if (chaseAction === "stopPreview") {
      window.postMessage({ type: "chase_bootleg:previewStop" }, "*");
    } else if (chaseAction === "stopCartridge") {
      chaseMine.nowPlaying = null;
      chaseMine.autoplay = false;
    } else if (chaseAction === "recharge") {
      chaseMine.battery = 100;
    } else if (chaseAction === "moderateRequest") {
      const chaseRequest = chaseSnapshot.requests.find(
        (chaseItem) => chaseItem.id === chaseData.requestId,
      );
      if (chaseRequest)
        chaseRequest.status = chaseData.status as "accepted" | "dismissed";
    } else if (chaseAction === "crewAdd") {
      const chaseSource = Number(chaseData.source);
      if (!Number.isInteger(chaseSource) || chaseSource < 1)
        throw new Error("Enter a valid player server ID.");
      if (
        chaseSnapshot.crew.some((chaseItem) => chaseItem.source === chaseSource)
      )
        throw new Error("This player is already on your crew.");
      chaseSnapshot.crew.push({
        source: chaseSource,
        name: `Guest ${chaseSource}`,
        memberId: chaseSource + 100,
        online: true,
      });
    } else if (chaseAction === "crewRemove") {
      chaseSnapshot.crew = chaseSnapshot.crew.filter((chaseItem) =>
        chaseData.memberId
          ? chaseItem.memberId !== chaseData.memberId
          : chaseItem.source !== chaseData.source,
      );
    } else if (chaseAction === "withdraw") {
      const chaseAmount = Number(chaseData.amount);
      if (
        !Number.isInteger(chaseAmount) ||
        chaseAmount < 1 ||
        chaseAmount > (chaseMine.balance || 0)
      )
        throw new Error(
          "The withdrawal exceeds the available station balance.",
        );
      chaseMine.balance = (chaseMine.balance || 0) - chaseAmount;
    } else {
      throw new Error("This action is unavailable in the preview.");
    }
    chaseSnapshot.stations = chaseSnapshot.stations.map((chaseItem) =>
      chaseItem.id === chaseMine.id ? { ...chaseMine } : chaseItem,
    );
  }
  ChasePreviewSpeech();
  return structuredClone(chaseSnapshot);
}
