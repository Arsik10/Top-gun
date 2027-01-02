// Pulling Gs for macOS: one window with the system's own web view, showing the game that lies inside the app.
// Nothing of Apple's SDK is needed to build it: the Objective-C runtime and the frameworks are looked up when the app starts.
#include <dlfcn.h>
#include <pwd.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

typedef void *id;
typedef void *SEL;
typedef struct { double x, y, w, h; } Rect;
typedef void (*Fn)(void);

static Fn msg; // objc_msgSend; every call below casts it to the exact types of the method
static id (*getClass)(const char *);
static SEL (*sel)(const char *);
static id (*newClass)(id, const char *, size_t);
static void (*addClass)(id);
static signed char (*addMethod)(id, SEL, Fn, const char *);
static id (*getProtocol)(const char *);
static signed char (*addProtocol)(id, id);

static id m0(id o, const char *s) { return ((id(*)(id, SEL))msg)(o, sel(s)); }
static id m1(id o, const char *s, id a) { return ((id(*)(id, SEL, id))msg)(o, sel(s), a); }
static id m2(id o, const char *s, id a, id b) { return ((id(*)(id, SEL, id, id))msg)(o, sel(s), a, b); }
static id mi(id o, const char *s, long a) { return ((id(*)(id, SEL, long))msg)(o, sel(s), a); }
static void mb(id o, const char *s, int a) { ((void (*)(id, SEL, signed char))msg)(o, sel(s), (signed char)a); }
static int has(id o, const char *s) { return ((signed char (*)(id, SEL, SEL))msg)(o, sel("respondsToSelector:"), sel(s)) != 0; }
static id make(const char *c) { return m0(m0(getClass(c), "alloc"), "init"); }
static id str(const char *s) { return ((id(*)(id, SEL, const char *))msg)(getClass("NSString"), sel("stringWithUTF8String:"), s); }
static const char *utf8(id s) { return s ? ((const char *(*)(id, SEL))msg)(s, sel("UTF8String")) : 0; }

// ---- progress: a copy in ~/Library/Application Support/Pulling Gs/save.json, because web views have been known to forget
static char folder[1024], file[1100], part[1100];
static void places(void) {
  const char *home = getenv("HOME");
  if (!home || !*home) { struct passwd *p = getpwuid(getuid()); home = p ? p->pw_dir : "/tmp"; }
  snprintf(folder, sizeof folder, "%s/Library/Application Support/Pulling Gs", home);
  snprintf(file, sizeof file, "%s/save.json", folder); snprintf(part, sizeof part, "%s/save.part", folder);
}
static char *readSave(void) { // as a line of JavaScript, or nothing
  FILE *f = fopen(file, "rb"); if (!f) return 0;
  static const char head[] = "window.__appSave="; size_t h = sizeof head - 1; char *t = 0;
  if (!fseek(f, 0, SEEK_END)) { long n = ftell(f); if (n > 1 && n < 4000000 && (t = malloc(h + (size_t)n + 2))) { rewind(f); memcpy(t, head, h); size_t r = fread(t + h, 1, (size_t)n, f); t[h + r] = ';'; t[h + r + 1] = 0; if (t[h] != '{') { free(t); t = 0; } } }
  fclose(f); return t;
}
static void onMessage(id self, SEL cmd, id controller, id message) { // window.webkit.messageHandlers.save.postMessage(text)
  (void)self; (void)cmd; (void)controller;
  id body = m0(message, "body"); if (!body || !has(body, "UTF8String")) return;
  const char *t = utf8(body); if (!t || *t != '{') return;
  mkdir(folder, 0755); FILE *f = fopen(part, "wb"); if (!f) return;
  size_t n = strlen(t); int ok = fwrite(t, 1, n, f) == n; if (fclose(f)) ok = 0;
  if (ok) rename(part, file); else unlink(part); // the old file stays until the new one is complete
}

static signed char quitWithWindow(id self, SEL cmd, id app) { (void)self; (void)cmd; (void)app; return 1; }
static void pageDied(id self, SEL cmd, id web) { (void)self; (void)cmd; m0(web, "reload"); } // the page's process ran out of memory: start again, progress is saved
static void noBeep(id self, SEL cmd, id event) { (void)self; (void)cmd; (void)event; } // keys the page has used already would make the window beep

static id item(id menu, const char *title, const char *action, const char *key) {
  id i = ((id(*)(id, SEL, id, SEL, id))msg)(m0(getClass("NSMenuItem"), "alloc"), sel("initWithTitle:action:keyEquivalent:"), str(title), action ? sel(action) : 0, str(key));
  m1(menu, "addItem:", i); return i;
}
static id submenu(id bar, const char *title) {
  id i = make("NSMenuItem"), m = m1(m0(getClass("NSMenu"), "alloc"), "initWithTitle:", str(title)); m1(bar, "addItem:", i); m1(i, "setSubmenu:", m); return m;
}

static int fail(const char *what) { fprintf(stderr, "Pulling Gs: %s not found\n", what); return 1; }
int main(void) {
  void *rt = dlopen("/usr/lib/libobjc.A.dylib", RTLD_NOW); if (!rt) return fail("Objective-C");
  if (!dlopen("/System/Library/Frameworks/AppKit.framework/AppKit", RTLD_NOW)) return fail("AppKit");
  if (!dlopen("/System/Library/Frameworks/WebKit.framework/WebKit", RTLD_NOW)) return fail("WebKit");
  *(void **)&msg = dlsym(rt, "objc_msgSend"); *(void **)&getClass = dlsym(rt, "objc_getClass"); *(void **)&sel = dlsym(rt, "sel_registerName"); *(void **)&newClass = dlsym(rt, "objc_allocateClassPair");
  *(void **)&addClass = dlsym(rt, "objc_registerClassPair"); *(void **)&addMethod = dlsym(rt, "class_addMethod"); *(void **)&getProtocol = dlsym(rt, "objc_getProtocol"); *(void **)&addProtocol = dlsym(rt, "class_addProtocol");
  if (!msg || !getClass || !sel || !newClass || !addClass || !addMethod) return fail("the runtime");
  places(); make("NSAutoreleasePool");

  id app = m0(getClass("NSApplication"), "sharedApplication"); mi(app, "setActivationPolicy:", 0);
  id Helper = newClass(getClass("NSObject"), "PGsHelper", 0);
  addMethod(Helper, sel("applicationShouldTerminateAfterLastWindowClosed:"), (Fn)quitWithWindow, "c@:@");
  addMethod(Helper, sel("userContentController:didReceiveScriptMessage:"), (Fn)onMessage, "v@:@@");
  addMethod(Helper, sel("webViewWebContentProcessDidTerminate:"), (Fn)pageDied, "v@:@");
  if (getProtocol && addProtocol) { const char *p[] = { "NSApplicationDelegate", "WKScriptMessageHandler", "WKNavigationDelegate" }; for (int i = 0; i < 3; i++) { id q = getProtocol(p[i]); if (q) addProtocol(Helper, q); } }
  addClass(Helper); id helper = m0(m0(Helper, "alloc"), "init"); m1(app, "setDelegate:", helper);
  id Window = newClass(getClass("NSWindow"), "PGsWindow", 0); addMethod(Window, sel("keyDown:"), (Fn)noBeep, "v@:@"); addClass(Window);

  id bar = make("NSMenu"), m = submenu(bar, "Pulling Gs");
  item(m, "Hide Pulling Gs", "hide:", "h"); m1(m, "addItem:", m0(getClass("NSMenuItem"), "separatorItem")); item(m, "Quit Pulling Gs", "terminate:", "q");
  m = submenu(bar, "Edit"); item(m, "Cut", "cut:", "x"); item(m, "Copy", "copy:", "c"); item(m, "Paste", "paste:", "v"); item(m, "Select All", "selectAll:", "a");
  m = submenu(bar, "Window"); mi(item(m, "Full Screen", "toggleFullScreen:", "f"), "setKeyEquivalentModifierMask:", (1L << 18) | (1L << 20)); item(m, "Minimize", "performMiniaturize:", "m"); item(m, "Close", "performClose:", "w");
  m1(app, "setMainMenu:", bar);

  Rect r = { 0, 0, 1280, 760 }; // title, close, minimise, resize = 1 + 2 + 4 + 8; 2 = a buffered window
  id win = ((id(*)(id, SEL, Rect, unsigned long, unsigned long, signed char))msg)(m0(Window, "alloc"), sel("initWithContentRect:styleMask:backing:defer:"), r, 15, 2, 0);
  m1(win, "setTitle:", str("Pulling Gs")); mi(win, "setCollectionBehavior:", 1L << 7); mb(win, "setReleasedWhenClosed:", 0); m1(win, "setBackgroundColor:", m0(getClass("NSColor"), "blackColor"));

  id conf = make("WKWebViewConfiguration"), pages = m0(conf, "userContentController"), prefs = m0(conf, "preferences");
  if (has(conf, "setMediaTypesRequiringUserActionForPlayback:")) mi(conf, "setMediaTypesRequiringUserActionForPlayback:", 0); // sound from the start
  if (has(prefs, "setElementFullscreenEnabled:")) mb(prefs, "setElementFullscreenEnabled:", 1);
  m2(pages, "addScriptMessageHandler:name:", helper, str("save"));
  char *js = readSave(); id text = js ? str(js) : 0;
  if (text) m1(pages, "addUserScript:", ((id(*)(id, SEL, id, long, signed char))msg)(m0(getClass("WKUserScript"), "alloc"), sel("initWithSource:injectionTime:forMainFrameOnly:"), text, 0, 1));
  free(js);
  id web = ((id(*)(id, SEL, Rect, id))msg)(m0(getClass("WKWebView"), "alloc"), sel("initWithFrame:configuration:"), r, conf);
  m1(web, "setNavigationDelegate:", helper); m1(win, "setContentView:", web);

  id folderPath = m1(m0(m0(getClass("NSBundle"), "mainBundle"), "resourcePath"), "stringByAppendingPathComponent:", str("www"));
  id page = m1(getClass("NSURL"), "fileURLWithPath:", m1(folderPath, "stringByAppendingPathComponent:", str("index.html")));
  m2(web, "loadFileURL:allowingReadAccessToURL:", page, ((id(*)(id, SEL, id, signed char))msg)(getClass("NSURL"), sel("fileURLWithPath:isDirectory:"), folderPath, 1));

  m0(win, "center"); m1(win, "setFrameAutosaveName:", str("main")); m1(win, "makeKeyAndOrderFront:", 0); m1(win, "makeFirstResponder:", web); mb(app, "activateIgnoringOtherApps:", 1);
  // no screen saver and no throttling while the game is open (a gamepad alone would not keep the Mac awake)
  id info = m0(getClass("NSProcessInfo"), "processInfo"); if (has(info, "beginActivityWithOptions:reason:")) m0(((id(*)(id, SEL, unsigned long long, id))msg)(info, sel("beginActivityWithOptions:reason:"), (1ULL << 40) | 0x00FFFFFFULL, str("Flying")), "retain");
  m0(app, "run");
  return 0;
}
