var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var _a;
import { jsx, jsxs } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable, json } from "@remix-run/node";
import { RemixServer, useLoaderData, Meta, Links, ScrollRestoration, Scripts, Outlet, useNavigate, useRouteError, isRouteErrorResponse } from "@remix-run/react";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { NextUIProvider, ButtonGroup, Button, Select, SelectItem, Popover, PopoverTrigger, PopoverContent, Card, CardHeader, Divider, CardBody } from "@nextui-org/react";
import { createContext, useContext, useState, useCallback, useMemo, useRef } from "react";
import acceptLanguage from "accept-language-parser";
import { subDays, isSameDay, format, parseISO, startOfWeek, addDays } from "date-fns";
import allLocales from "@fullcalendar/core/locales-all";
import dayGridPlugin from "@fullcalendar/daygrid";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { twMerge } from "tailwind-merge";
import parse from "html-react-parser";
import { google } from "googleapis";
const ABORT_DELAY = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, remixContext, loadContext) {
  return isbot(request.headers.get("user-agent") || "") ? handleBotRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  ) : handleBrowserRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  );
}
function handleBotRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        }
      ),
      {
        onAllReady() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}
function handleBrowserRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        }
      ),
      {
        onShellReady() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest
}, Symbol.toStringTag, { value: "Module" }));
const LocaleContext = createContext(void 0);
function useLocale() {
  return useContext(LocaleContext);
}
function getLocaleFromAcceptLanguage(header) {
  if (!header) {
    return void 0;
  }
  const language = acceptLanguage.parse(header)[0];
  if (language == null ? void 0 : language.region) {
    return `${language.code}-${language.region.toUpperCase()}`;
  }
  return language == null ? void 0 : language.code;
}
const stylesheet = "/assets/tailwind-C4tBKEZU.css";
const links = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous"
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
  },
  { rel: "stylesheet", href: stylesheet }
];
const loader$1 = async ({ request }) => {
  const locale = getLocaleFromAcceptLanguage(request.headers.get("Accept-Language"));
  return { locale };
};
function Layout({ children }) {
  const { locale } = useLoaderData();
  return /* @__PURE__ */ jsxs("html", { lang: locale === "ja" ? "ja" : "en", className: "dark", children: [
    /* @__PURE__ */ jsxs("head", { children: [
      /* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
      /* @__PURE__ */ jsx("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      /* @__PURE__ */ jsx(Meta, {}),
      /* @__PURE__ */ jsx(Links, {})
    ] }),
    /* @__PURE__ */ jsx("body", { children: /* @__PURE__ */ jsx(NextUIProvider, { children: /* @__PURE__ */ jsxs(LocaleContext.Provider, { value: locale, children: [
      children,
      /* @__PURE__ */ jsx(ScrollRestoration, {}),
      /* @__PURE__ */ jsx(Scripts, {})
    ] }) }) })
  ] });
}
function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
}
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Layout,
  default: App,
  links,
  loader: loader$1
}, Symbol.toStringTag, { value: "Module" }));
const CalendarHeader = ({
  start,
  end,
  onToday,
  onNext,
  onPrev,
  onChangeView,
  initialView,
  todayLabel,
  className
}) => {
  var _a2;
  const locale = useLocale();
  const langCode = (_a2 = locale == null ? void 0 : locale.split("-")) == null ? void 0 : _a2[0];
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: twMerge(
        "grid gap-2 grid-cols-[repeat(2,max-content)] sm:grid-cols-[repeat(3,max-content)] justify-between items-center",
        className
      ),
      children: [
        /* @__PURE__ */ jsxs(ButtonGroup, { children: [
          /* @__PURE__ */ jsx(Button, { onClick: onToday, className: "px-4", "aria-label": "Today", children: todayLabel ?? getToday(locale) }),
          /* @__PURE__ */ jsx(Button, { isIconOnly: true, onClick: onPrev, "aria-label": "Previous", children: "◀" }),
          /* @__PURE__ */ jsx(Button, { isIconOnly: true, onClick: onNext, "aria-label": "Next", children: "▶" })
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "text-lg text-center col-span-2 sm:col-span-1", children: formatRange$1(locale, start, end) }),
        /* @__PURE__ */ jsx("div", { className: "w-40 row-start-1 col-start-2 sm:col-start-3", children: /* @__PURE__ */ jsxs(
          Select,
          {
            defaultSelectedKeys: initialView ? [initialView] : void 0,
            disallowEmptySelection: true,
            "aria-label": "view type",
            onChange: (e) => onChangeView == null ? void 0 : onChangeView(e.target.value),
            children: [
              /* @__PURE__ */ jsx(SelectItem, { "data-testid": "dayGridMonth", children: langCode === "ja" ? "月" : "Month" }, "dayGridMonth"),
              /* @__PURE__ */ jsx(SelectItem, { "data-testid": "timeGridWeek", children: langCode === "ja" ? "週" : "Week" }, "timeGridWeek"),
              /* @__PURE__ */ jsx(SelectItem, { "data-testid": "timeGridFourDay", children: langCode === "ja" ? "4日" : "4 Days" }, "timeGridFourDay"),
              /* @__PURE__ */ jsx(SelectItem, { "data-testid": "timeGridDay", children: langCode === "ja" ? "日" : "Day" }, "timeGridDay")
            ]
          }
        ) })
      ]
    }
  );
};
function formatRange$1(locale, start, end) {
  const startDate = start ? new Date(start) : /* @__PURE__ */ new Date();
  const endDate = end ? subDays(new Date(end), 1) : /* @__PURE__ */ new Date();
  const format2 = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return format2.formatRange(startDate, endDate);
}
function getToday(locale) {
  const format2 = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric"
  });
  return format2.format(/* @__PURE__ */ new Date());
}
const EventCell = ({ title, timeText, viewType, color, start, end, className }) => {
  const isDayGridMonth = viewType === "dayGridMonth";
  const displaysDot = isDayGridMonth && isSameDay(start, end);
  return /* @__PURE__ */ jsx("div", { className: twMerge("h-full p-0.5 overflow-hidden", className), children: isDayGridMonth ? /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-1", children: [
    displaysDot && /* @__PURE__ */ jsx("div", { style: { backgroundColor: color }, className: "w-2.5 h-2.5 rounded-full" }),
    timeText && /* @__PURE__ */ jsx("p", { children: timeText }),
    /* @__PURE__ */ jsx("p", { className: "text-nowrap font-bold", children: title })
  ] }) : /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("p", { children: title }),
    /* @__PURE__ */ jsx("p", { className: "text-xs", children: timeText })
  ] }) });
};
const EventDetail = ({ title, start, end, description, location, people, conference, className }) => {
  const locale = useLocale();
  return /* @__PURE__ */ jsxs("div", { className: twMerge("space-y-2", className), children: [
    /* @__PURE__ */ jsx("p", { className: "font-bold text-lg", children: title }),
    /* @__PURE__ */ jsx("p", { children: formatRange(locale, start, end) }),
    conference && /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { href: conference.url, target: "_blank", rel: "noreferrer", className: "", children: conference.name }) }),
    location && /* @__PURE__ */ jsx(Location, { location }),
    people && /* @__PURE__ */ jsx("div", { children: people.map((attendee) => /* @__PURE__ */ jsxs("p", { children: [
      attendee.displayName,
      " <",
      attendee.email,
      ">"
    ] }, `${attendee.displayName}-${attendee.email}`)) }),
    description && /* @__PURE__ */ jsx("p", { children: parse(description) })
  ] });
};
const Location = ({ location }) => {
  let innerContent = location;
  if (location.startsWith("https://") || location.startsWith("http://")) {
    const domain = new URL(location).hostname;
    innerContent = /* @__PURE__ */ jsx("a", { href: location, target: "_blank", rel: "noreferrer", children: domain });
  }
  return /* @__PURE__ */ jsx("p", { className: "overflow-ellipsis whitespace-nowrap overflow-x-hidden", children: innerContent });
};
function formatRange(locale, start, end) {
  const format2 = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "numeric"
  });
  if (start && end) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return format2.formatRange(startDate, endDate);
  }
  if (start) {
    const startDate = new Date(start);
    return format2.format(startDate);
  }
  return "";
}
const colors = ["#053B48", "#62420E", "#992F7B", "#0E793C", "#6020A0", "#004493"];
function getColor(index) {
  return colors[index % colors.length] ?? colors[0];
}
const Calendar = ({ calendars, onChangeDate, initialDate, initialView = "dayGridMonth" }) => {
  const [dateRange, setDateRange] = useState();
  const locale = useLocale();
  const handleDatesSet = useCallback(
    ({ start, end }) => {
      const newStartDate = format(start, "yyyy-MM-dd");
      const newEndDate = format(end, "yyyy-MM-dd");
      if (newStartDate !== (dateRange == null ? void 0 : dateRange.start) && newEndDate !== (dateRange == null ? void 0 : dateRange.end)) {
        if (dateRange) {
          onChangeDate == null ? void 0 : onChangeDate(newStartDate, newEndDate);
        }
        setDateRange({ start: newStartDate, end: newEndDate });
      }
    },
    [onChangeDate, dateRange]
  );
  const eventSources = useMemo(() => {
    return calendars.map((cal, index) => ({ events: cal.events, color: getColor(index) }));
  }, [calendars]);
  const calendarRef = useRef(null);
  const [currentViewType, setViewType] = useState(initialView);
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col h-full space-y-2 sm:space-y-4", children: [
    /* @__PURE__ */ jsx(
      CalendarHeader,
      {
        start: dateRange == null ? void 0 : dateRange.start,
        end: dateRange == null ? void 0 : dateRange.end,
        onToday: () => {
          var _a2;
          return (_a2 = calendarRef.current) == null ? void 0 : _a2.getApi().today();
        },
        onNext: () => {
          var _a2;
          return (_a2 = calendarRef.current) == null ? void 0 : _a2.getApi().next();
        },
        onPrev: () => {
          var _a2;
          return (_a2 = calendarRef.current) == null ? void 0 : _a2.getApi().prev();
        },
        onChangeView: (viewType) => {
          var _a2;
          (_a2 = calendarRef.current) == null ? void 0 : _a2.getApi().changeView(viewType);
          setViewType(viewType);
        },
        initialView
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-x-auto", children: /* @__PURE__ */ jsx(
      "div",
      {
        className: twMerge(
          "h-full",
          currentViewType === "dayGridMonth" || currentViewType === "timeGridWeek" ? "min-w-[800px]" : void 0
        ),
        children: /* @__PURE__ */ jsx(
          FullCalendar,
          {
            ref: calendarRef,
            initialDate,
            height: "100%",
            plugins: [dayGridPlugin, timeGridPlugin],
            initialView,
            eventSources,
            datesSet: handleDatesSet,
            locale,
            locales: allLocales,
            nowIndicator: true,
            firstDay: 1,
            views: {
              timeGridFourDay: {
                type: "timeGrid",
                duration: { days: 4 },
                buttonText: "4日"
              }
            },
            headerToolbar: false,
            eventContent: renderContent
          }
        )
      }
    ) })
  ] });
};
function renderContent({ event, timeText, view, backgroundColor }) {
  return /* @__PURE__ */ jsxs(Popover, { placement: view.type === "timeGridDay" ? "bottom-start" : "right-start", children: [
    /* @__PURE__ */ jsx(PopoverTrigger, { children: /* @__PURE__ */ jsx("div", { className: "h-full cursor-pointer", children: /* @__PURE__ */ jsx(
      EventCell,
      {
        title: event.title,
        timeText,
        viewType: view.type,
        color: backgroundColor,
        start: event.startStr,
        end: event.endStr
      }
    ) }) }),
    /* @__PURE__ */ jsx(PopoverContent, { children: /* @__PURE__ */ jsx("div", { className: "p-4 max-w-2xl max-h-[60vh] overflow-y-auto", children: /* @__PURE__ */ jsx(
      EventDetail,
      {
        title: event.title,
        start: event.startStr,
        end: event.endStr,
        location: event.extendedProps.location,
        people: event.extendedProps.people,
        description: event.extendedProps.description,
        conference: event.extendedProps.conference
      }
    ) }) })
  ] });
}
const ErrorMessage = ({ title, message }) => {
  return /* @__PURE__ */ jsxs(Card, { className: "max-w-[400px] mx-auto mt-8 bg-danger-900", children: [
    /* @__PURE__ */ jsx(CardHeader, { className: "flex gap-3", children: /* @__PURE__ */ jsx("div", { className: "flex flex-col", children: /* @__PURE__ */ jsx("p", { className: "text-lg font-bold text-danger-200", children: title }) }) }),
    /* @__PURE__ */ jsx(Divider, {}),
    /* @__PURE__ */ jsx(CardBody, { children: message && /* @__PURE__ */ jsx("p", { className: "text-danger-200", children: message }) })
  ] });
};
const config = {
  GOOGLE_AUTH_SUBJECT: process.env.GOOGLE_AUTH_SUBJECT,
  CALENDAR_IDS: ((_a = process.env.CALENDAR_IDS) == null ? void 0 : _a.split(",")) ?? [],
  REMINDER_SETTINGS: process.env.REMINDER_SETTINGS ? JSON.parse(process.env.REMINDER_SETTINGS) : [],
  REMINDER_TEMPLATE: process.env.REMINDER_TEMPLATE || 'Reminder: "<%= it.title %>" starts in <%= it.minutesBefore %> minutes.',
  WEBHOOK_URL: process.env.WEBHOOK_URL
};
let calendarClient = null;
class GoogleCalendarRepository {
  constructor(calendarId) {
    __publicField(this, "calendarId");
    this.calendarId = calendarId;
  }
  async getCalendarClient() {
    if (calendarClient) {
      return calendarClient;
    }
    const auth = new google.auth.GoogleAuth({
      keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS,
      scopes: ["https://www.googleapis.com/auth/calendar.readonly"]
    });
    const authClient = await auth.getClient();
    if (!authClient.subject) {
      authClient.subject = config.GOOGLE_AUTH_SUBJECT;
    }
    calendarClient = google.calendar({ version: "v3", auth: authClient });
    return calendarClient;
  }
  async getEvents(minDate, maxDate) {
    console.debug(`Fetching events from Google Calendar: ${this.calendarId} from ${minDate} to ${maxDate}`);
    const calendar = await this.getCalendarClient();
    const response = await calendar.events.list({
      calendarId: this.calendarId,
      timeMin: minDate.toISOString(),
      timeMax: maxDate.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
      maxResults: 2500
    });
    const events = response.data.items || [];
    return events.map((event) => {
      var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      const videoUrl = (_c = (_b = (_a2 = event.conferenceData) == null ? void 0 : _a2.entryPoints) == null ? void 0 : _b.find((e) => e.entryPointType === "video")) == null ? void 0 : _c.uri;
      const conferenceName = (_e = (_d = event.conferenceData) == null ? void 0 : _d.conferenceSolution) == null ? void 0 : _e.name;
      return {
        id: event.id ?? "",
        start: ((_f = event.start) == null ? void 0 : _f.dateTime) ?? ((_g = event.start) == null ? void 0 : _g.date) ?? "",
        end: ((_h = event.end) == null ? void 0 : _h.dateTime) ?? ((_i = event.end) == null ? void 0 : _i.date) ?? "",
        title: event.summary ?? void 0,
        location: event.location ?? void 0,
        conference: videoUrl && conferenceName ? { name: conferenceName, url: videoUrl } : void 0,
        people: ((_j = event.attendees) == null ? void 0 : _j.map((attendee) => ({
          email: attendee.email ?? void 0,
          displayName: attendee.displayName ?? void 0,
          responseStatus: attendee.responseStatus,
          organizer: attendee.organizer ?? false
        }))) || [],
        description: event.description ?? void 0,
        calendarId: this.calendarId
      };
    }).filter((event) => event.id && event.start && event.end);
  }
}
const meta = () => {
  return [{ title: "Synk Calendar" }, { name: "description", content: "Calendar viewer" }];
};
function getDateRange(searchParams) {
  const startDateParam = searchParams.get("startDate");
  const endDateParam = searchParams.get("endDate");
  const startDate = startDateParam ? parseISO(startDateParam) : startOfWeek(/* @__PURE__ */ new Date(), { weekStartsOn: 1 });
  const endDate = endDateParam ? parseISO(endDateParam) : addDays(startDate, 7);
  return { startDate, endDate };
}
const loader = async ({ request }) => {
  var _a2;
  const url = new URL(request.url);
  const isMobile = ((_a2 = request.headers.get("user-agent")) == null ? void 0 : _a2.includes("Mobile/")) ?? false;
  const { startDate, endDate } = getDateRange(url.searchParams);
  const startDateStr = format(startDate, "yyyy-MM-dd");
  const endDateStr = format(endDate, "yyyy-MM-dd");
  const minDate = subDays(startDate, 7);
  const maxDate = addDays(endDate, 7);
  const repositories = config.CALENDAR_IDS.map((id) => new GoogleCalendarRepository(id));
  const calendars = await Promise.all(
    repositories.map(async (calendar) => ({
      calendarId: calendar.calendarId,
      events: await calendar.getEvents(minDate, maxDate)
    }))
  );
  return json({
    calendars,
    isMobile,
    startDate: startDateStr,
    endDate: endDateStr
  });
};
function Index() {
  const { calendars, startDate, isMobile } = useLoaderData();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsx("div", { className: "h-screen w-full p-4", children: /* @__PURE__ */ jsx(
    Calendar,
    {
      calendars,
      initialDate: startDate,
      initialView: isMobile ? "timeGridDay" : "timeGridWeek",
      onChangeDate: (startDate2, endDate) => {
        navigate({ search: `startDate=${startDate2}&endDate=${endDate}` }, { replace: true });
      }
    }
  ) });
}
function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error)) {
    return /* @__PURE__ */ jsx(ErrorMessage, { title: `${error.status} ${error.statusText}`, message: error.data });
  }
  if (error instanceof Error) {
    return /* @__PURE__ */ jsx(ErrorMessage, { title: "Error", message: error.message });
  }
  return /* @__PURE__ */ jsx(ErrorMessage, { title: "Unknown Error" });
}
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  default: Index,
  loader,
  meta
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-BHxBFhRi.js", "imports": ["/assets/components-86NcvihS.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/root-DRc9UaHi.js", "imports": ["/assets/components-86NcvihS.js", "/assets/useLocale-C7N6c-7Q.js"], "css": [] }, "routes/_index": { "id": "routes/_index", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": true, "module": "/assets/_index-CmgIx3Pq.js", "imports": ["/assets/components-86NcvihS.js", "/assets/useLocale-C7N6c-7Q.js"], "css": [] } }, "url": "/assets/manifest-befea7f6.js", "version": "befea7f6" };
const mode = "production";
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "v3_fetcherPersist": true, "v3_relativeSplatPath": true, "v3_throwAbortReason": true, "v3_singleFetch": true, "v3_lazyRouteDiscovery": true, "unstable_optimizeDeps": false, "unstable_routeConfig": false };
const isSpaMode = false;
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  mode,
  publicPath,
  routes
};
