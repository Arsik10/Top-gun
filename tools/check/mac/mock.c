// A stand-in for Apple's Objective-C runtime, so that mac/main.c can be tried on Linux: it writes down every call and plays the few objects the program asks back.
#define _GNU_SOURCE
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <dlfcn.h>
void *mock_open(const char *, int); void *mock_sym(void *, const char *);
#define dlopen mock_open
#define dlsym mock_sym
#define main app_main
#include "../../../mac/main.c"
#undef main
static const char *names[4096]; static int n; static Fn helperFn[3];
static id thing(const char *s) { names[n] = strdup(s); return (id)(names + n++); } // an object is a place in the list of names
static const char *nameOf(id o) { const char **p = (const char **)o; return o && p >= names && p < names + n ? *p : o ? "?" : "nil"; }
static id mGetClass(const char *c) { return thing(c); }
static SEL mSel(const char *s) { static char *k[256]; static int c; for (int i = 0; i < c; i++) if (!strcmp(k[i], s)) return k[i]; return k[c++] = strdup(s); }
static id mNew(id sup, const char *c, size_t x) { (void)x; printf("class %s : %s\n", c, nameOf(sup)); return thing(c); }
static void mAdd(id c) { printf("register %s\n", nameOf(c)); }
static signed char mMethod(id c, SEL s, Fn f, const char *t) { printf("method %s %s %s\n", nameOf(c), (char *)s, t); if (strstr(s, "ScriptMessage")) helperFn[0] = f; if (strstr(s, "LastWindow")) helperFn[1] = f; if (strstr(s, "keyDown")) helperFn[2] = f; return 1; }
static id mProto(const char *p) { return thing(p); }
static signed char mAddProto(id c, id p) { printf("protocol %s %s\n", nameOf(c), nameOf(p)); return 1; }
static long mMsg(id o, SEL s, long a, long b, long c) {
  const char *on = nameOf(o), *sn = s; char t[4200];
  if (!strcmp(sn, "UTF8String")) return (long)on; if (!strcmp(sn, "stringWithUTF8String:")) return (long)thing((const char *)a); if (!strcmp(sn, "respondsToSelector:")) return !(getenv("OLDMAC") && strstr((char *)a, "ElementFullscreen"));
  if (!strcmp(sn, "stringByAppendingPathComponent:")) { snprintf(t, sizeof t, "%s/%s", on, nameOf((id)a)); return (long)thing(t); } if (!strcmp(sn, "resourcePath")) return (long)thing("/Applications/Pulling Gs.app/Contents/Resources");
  if (!strncmp(sn, "fileURLWithPath:", 16)) { snprintf(t, sizeof t, "file:%s", nameOf((id)a)); return (long)thing(t); } if (!strcmp(sn, "alloc") || !strcmp(sn, "init")) return (long)thing(on); if (!strcmp(sn, "body")) return (long)o;
  if (!strncmp(sn, "initWithTitle:action:", 21)) { printf("item \"%s\" %s %s\n", nameOf((id)a), b ? (char *)b : "-", nameOf((id)c)); return (long)thing(nameOf((id)a)); }
  if (!o) { printf("CALL ON NIL %s\n", sn); return 0; }
  const char *x = strchr(sn, ':') ? (a > 0 && a < 4096 ? "" : nameOf((id)a)) : ""; printf("%s %s %s", on, sn, x); if (strchr(sn, ':') && a >= 0 && a < 4096) printf("%ld", a); if (strstr(sn, ":allowing") || strstr(sn, ":name:") || strstr(sn, ":configuration:")) printf(" | %s", nameOf((id)(strstr(sn, ":configuration:") ? a : b))); printf("\n");
  snprintf(t, sizeof t, "%.3000s.%.60s", strncmp(sn, "init", 4) ? on : on, sn); return (long)(strncmp(sn, "init", 4) ? thing(t) : thing(on)); }
void *dlopen(const char *p, int f) { (void)f; printf("open %s\n", p); return (void *)1; }
void *dlsym(void *h, const char *s) { (void)h; struct { const char *n; void *f; } k[] = { { "objc_msgSend", mMsg }, { "objc_getClass", mGetClass }, { "sel_registerName", mSel }, { "objc_allocateClassPair", mNew }, { "objc_registerClassPair", mAdd }, { "class_addMethod", mMethod }, { "objc_getProtocol", mProto }, { "class_addProtocol", mAddProto } }; for (unsigned i = 0; i < sizeof k / sizeof *k; i++) if (!strcmp(k[i].n, s)) return k[i].f; return 0; }
int main(int c, char **v) { int r = app_main(); for (int i = 1; i < c; i++) ((void (*)(id, SEL, id, id))helperFn[0])(0, 0, 0, thing(v[i])); printf("quit with window %d\n", ((signed char (*)(id, SEL, id))helperFn[1])(0, 0, 0)); ((void (*)(id, SEL, id))helperFn[2])(0, 0, 0); return r; }
