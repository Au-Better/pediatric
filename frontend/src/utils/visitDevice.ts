// What kind of device and browser a visit came from, such as "Phone, iOS, Safari".
//
// Worked out from the User-Agent header every browser sends, plus the two small
// hints Chrome, Edge and other Chromium browsers send on their own
// (Sec-CH-UA-Mobile and Sec-CH-UA). Nothing is asked of the browser, nothing is
// stored on the visitor's device, and only these three short labels are kept:
// never the User-Agent itself, a version number or a device model.
//
// One known blind spot: Safari on an iPad asks for desktop sites, so it sends a
// Mac's User-Agent and is counted as a computer running macOS.

export type DeviceKind = "Phone" | "Tablet" | "Computer" | "Unknown";

export interface VisitDevice {
  device: DeviceKind;
  /** iOS, iPadOS, Android, Windows, macOS, ChromeOS, Linux, Other ... */
  system: string;
  /** Safari, Chrome, Firefox, Edge, Samsung Internet, Instagram app, Other ... */
  browser: string;
}

/** The request headers this reads, so it can be tested without a Request. */
export interface DeviceHeaders {
  userAgent: string;
  /** Sec-CH-UA-Mobile: "?1" on a phone, "?0" otherwise (Chromium browsers only). */
  mobileHint?: string | null;
  /** Sec-CH-UA: the browser's brand list (Chromium browsers only). */
  brandsHint?: string | null;
}

export function deviceHeaders(request: Request): DeviceHeaders {
  return {
    userAgent: request.headers.get("user-agent") ?? "",
    mobileHint: request.headers.get("sec-ch-ua-mobile"),
    brandsHint: request.headers.get("sec-ch-ua"),
  };
}

function systemAndDevice(
  ua: string,
  mobileHint: string,
): { system: string; device: DeviceKind } {
  // Windows Phone's User-Agent also says "Android" and "iPhone": check it first.
  if (/Windows Phone/i.test(ua)) return { system: "Windows Phone", device: "Phone" };
  if (/iPad/.test(ua)) return { system: "iPadOS", device: "Tablet" };
  if (/iPhone|iPod/.test(ua)) return { system: "iOS", device: "Phone" };
  if (/Android/i.test(ua)) {
    // Android phones say "Mobile"; Android tablets don't (Firefox says "Tablet").
    // Chromium's own hint settles it when it's there.
    const phone =
      mobileHint === "?1" ||
      (mobileHint !== "?0" && /Mobile/i.test(ua) && !/Tablet/i.test(ua));
    return { system: "Android", device: phone ? "Phone" : "Tablet" };
  }
  if (/CrOS/.test(ua)) return { system: "ChromeOS", device: "Computer" };
  if (/Windows NT|Win64|WOW64/i.test(ua))
    return { system: "Windows", device: "Computer" };
  if (/Macintosh|Mac OS X/.test(ua)) return { system: "macOS", device: "Computer" };
  if (/Linux|X11|FreeBSD|OpenBSD/i.test(ua))
    return { system: "Linux", device: "Computer" };
  if (mobileHint === "?1" || /Mobi/i.test(ua))
    return { system: "Other", device: "Phone" };
  return { system: "Other", device: "Unknown" };
}

/** In-app browsers name the app that opened the link. Checked before anything else. */
const APPS: ReadonlyArray<[RegExp, string]> = [
  [/FBAN|FBAV|FB_IAB|FBIOS/, "Facebook app"],
  [/Instagram/, "Instagram app"],
  [/LinkedInApp/, "LinkedIn app"],
  [/musical_ly|BytedanceWebview|TikTok/i, "TikTok app"],
  [/Snapchat/, "Snapchat app"],
  [/Pinterest/, "Pinterest app"],
  [/\bGSA\//, "Google app"],
  [/\bLine\//, "LINE app"],
  [/MicroMessenger/, "WeChat app"],
];

/**
 * Browsers built on Chrome or Safari that still name themselves. Checked before
 * Chrome, Firefox and Safari, whose names many of them also carry.
 */
const BROWSERS: ReadonlyArray<[RegExp, string]> = [
  [/\bEdg(e|A|iOS)?\//, "Edge"],
  [/\bOPR\/|\bOPiOS\/|\bOPT\/|Opera/, "Opera"],
  [/SamsungBrowser\//, "Samsung Internet"],
  [/YaBrowser\//, "Yandex Browser"],
  [/UCBrowser\//, "UC Browser"],
  [/DuckDuckGo\/|\bDdg\//, "DuckDuckGo"],
  [/Vivaldi\//, "Vivaldi"],
  [/Firefox\/|FxiOS\//, "Firefox"],
];

function browserName(ua: string, brandsHint: string): string {
  for (const [pattern, name] of APPS) if (pattern.test(ua)) return name;
  for (const [pattern, name] of BROWSERS) if (pattern.test(ua)) return name;

  // Brave looks just like Chrome in its User-Agent, but names itself in Sec-CH-UA.
  if (/"Brave"/.test(brandsHint)) return "Brave";

  // A page shown inside another app on Android ("; wv)").
  if (/; wv\)/.test(ua)) return "In-app browser";
  if (/CriOS\/|Chrome\/|Chromium\//.test(ua)) return "Chrome";
  if (/Safari\//.test(ua) && /Version\//.test(ua)) return "Safari";
  // A page shown inside another app on an iPhone or iPad: WebKit, but no "Safari".
  if (/AppleWebKit/.test(ua) && /iPhone|iPad|iPod/.test(ua))
    return "In-app browser";
  return "Other";
}

/** The device kind, operating system and browser a page request came from. */
export function visitDevice(headers: DeviceHeaders): VisitDevice {
  const ua = headers.userAgent ?? "";
  const { system, device } = systemAndDevice(ua, headers.mobileHint ?? "");
  return { device, system, browser: browserName(ua, headers.brandsHint ?? "") };
}
