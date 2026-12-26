// Only embed Google Drive file links. Discard tracking and account parameters.
export function drivePreview(input: string) {
  try {
    const url = new URL(input.trim());
    if (url.origin !== "https://drive.google.com" || url.username || url.password) return "";
    const id = url.pathname === "/open" ? url.searchParams.get("id")
      : url.pathname.match(/^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/)?.[1];
    if (!id || !/^[\w-]{10,150}$/.test(id)) return "";
    const key = url.searchParams.get("resourcekey");
    if (key && !/^[\w-]{1,150}$/.test(key)) return "";
    return "https://drive.google.com/file/d/" + id + "/preview" + (key ? "?resourcekey=" + key : "");
  } catch { return ""; }
}
