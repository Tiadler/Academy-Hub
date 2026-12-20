export const maxVideoSize = 50_000_000;
export const bucket = "learning-videos";
export const filePattern =
  /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\.(mp4|webm)$/;
export type Clip = {
  id: string;
  title: string;
  course: string;
  week: number;
  source: string;
  created_at: string;
};
export function parseMedia(input: string) {
  if (filePattern.test(input)) return { kind: "file", url: input } as const;
  try {
    const u = new URL(input);
    if (
      u.protocol !== "https:" ||
      u.username ||
      u.password ||
      u.port ||
      input.length > 2048
    )
      return null;
    const host = u.hostname.replace(/^(www\.|m\.|music\.)/, "");
    const parts = u.pathname.split("/");
    if (u.hostname === "drive.google.com") {
      // Link-shared files sometimes require a resource key.
      const match = u.pathname.match(
        /^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/,
      );
      const id =
        match?.[1] ??
        (/^\/(?:open|uc)\/?$/.test(u.pathname)
          ? u.searchParams.get("id")
          : null);
      const resource =
        u.searchParams.get("resourcekey") ?? u.searchParams.get("resourceKey");
      if (
        !id ||
        !/^[-\w]{10,200}$/.test(id) ||
        (resource !== null && !/^[\w-]{1,256}$/.test(resource))
      )
        return null;
      const root = "https://drive.google.com/file/d/" + id;
      const suffix = resource ? "?resourcekey=" + resource : "";
      return {
        kind: "drive",
        url: root + "/view" + suffix,
        embed: root + "/preview" + suffix,
      } as const;
    }
    if (["youtube.com", "youtube-nocookie.com", "youtu.be"].includes(host)) {
      const id =
        host === "youtu.be"
          ? parts[1]
          : ["embed", "shorts", "live"].includes(parts[1])
            ? parts[2]
            : parts[1] === "watch"
              ? u.searchParams.get("v")
              : null;
      if (!id || !/^[-_a-zA-Z0-9]{11}$/.test(id)) return null;
      const query = u.searchParams.get("t") || u.searchParams.get("start");
      const start = query && /^\d+s?$/.test(query) ? parseInt(query) : 0;
      return {
        kind: "youtube",
        url:
          "https://www.youtube.com/watch?v=" +
          id +
          (start ? "&t=" + start : ""),
        embed:
          "https://www.youtube-nocookie.com/embed/" +
          id +
          (start ? "?start=" + start : ""),
      } as const;
    }
    if (/\.(mp4|webm)$/i.test(u.pathname))
      return { kind: "direct", url: u.href } as const;
  } catch {}
  return null;
}
