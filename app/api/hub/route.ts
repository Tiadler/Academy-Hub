import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import content from "../../../.generated/course.json";
import plan from "../../../.generated/plan.json";
import { lessons } from "../../ads-lessons";
import { videoAction } from "../../../lib/video-library";

const names = ["tiendd", "duclv"];
const url = process.env.SUPABASE_URL,
  publish = process.env.SUPABASE_PUBLISHABLE_KEY;
const local =
  process.env.NODE_ENV === "development" &&
  !url &&
  !publish &&
  !process.env.VERCEL;
const respond = (data: unknown, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const denied = () => respond({ error: "Hãy đăng nhập lại." }, 401);
const fail = (error: string) => respond({ error }, 400);
const read = (file: string) =>
  JSON.parse(fs.readFileSync(".local/" + file + ".json", "utf8"));
const write = (file: string, value: unknown) =>
  fs.writeFileSync(".local/" + file + ".json", JSON.stringify(value));
function validPassword(name: string, pw: string) {
  const { salt, hash } = read(name);
  return timingSafeEqual(Buffer.from(hash, "hex"), scryptSync(pw, salt, 64));
}
export async function POST(req: Request) {
  try {
    if (
      req.headers.get("content-type") !== "application/json" ||
      req.headers.get("sec-fetch-site") === "cross-site"
    )
      return denied();
    const origin = req.headers.get("origin");
    if (origin && new URL(origin).host !== req.headers.get("host"))
      return denied();
    if (!local && (!url || !publish))
      return respond({ error: "Chưa cấu hình Supabase trên máy chủ." }, 503);
    const { action, user, password, remember, key, value } = await req.json();
    const jar = await cookies();
    const token = jar.get("study")?.value || "";
    const db = local
      ? null
      : createClient(url!, publish!, {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
          },
        });
    const save = (token: string, refresh: string, keep: boolean) => {
      const opts = {
        httpOnly: true,
        secure: !local,
        sameSite: "lax" as const,
        path: "/",
        ...(keep ? { maxAge: 2592000 } : {}),
      };
      jar.set("study", token, opts);
      jar.set("refresh", refresh, opts);
      jar.set("keep", keep ? "1" : "0", opts);
    };
    const loginFail = () => fail("Tên đăng nhập hoặc mật khẩu chưa đúng.");
    if (action === "login") {
      if (
        !names.includes(user) ||
        typeof password !== "string" ||
        password.length > 256
      )
        return loginFail();
      if (db) {
        const { data, error } = await db.auth.signInWithPassword({
          email: user + "@studyhub.example.com",
          password,
        });
        if (
          error ||
          !data.session ||
          data.user.app_metadata.study_user !== user
        )
          return loginFail();
        save(data.session.access_token, data.session.refresh_token, remember);
      } else {
        if (!validPassword(user, password)) return loginFail();
        const id = randomBytes(32).toString("hex");
        write(id, { name: user, expires: Date.now() + 2592000000 });
        save(id, "", remember);
      }
      return respond({ ok: true });
    }
    let name = "",
      uid = "";
    if (db && token) {
      const { data } = await db.auth.setSession({
        access_token: token,
        refresh_token: jar.get("refresh")?.value || "",
      });
      if (data.session) {
        const {
          data: { user: verified },
        } = await db.auth.getUser();
        name = verified?.app_metadata.study_user || "";
        uid = verified?.id || "";
        if (data.session.access_token !== token)
          save(
            data.session.access_token,
            data.session.refresh_token,
            jar.get("keep")?.value === "1",
          );
      }
    } else if (
      local &&
      /^[a-f0-9]{64}$/.test(token) &&
      fs.existsSync(".local/" + token + ".json")
    ) {
      const session = read(token);
      if (session.expires > Date.now()) name = session.name;
    }
    if (action === "logout") {
      if (db && name) await db.auth.signOut({ scope: "local" });
      if (local && name) fs.unlinkSync(".local/" + token + ".json");
      for (const k of ["study", "refresh", "keep"]) jar.delete(k);
      return respond({ ok: true });
    }
    if (!names.includes(name)) return denied();
    if (action === "plan") return respond(plan);
    if (
      typeof action === "string" &&
      (action === "videos" || action.startsWith("video-"))
    ) {
      const result = await videoAction(
        db,
        name,
        action,
        key,
        value,
        content.index,
      );
      return result.error ? fail(result.error) : respond(result);
    }
    if (action === "password") {
      if (
        typeof value !== "string" ||
        value.length < 10 ||
        value.length > 128 ||
        typeof password !== "string" ||
        password.length > 256
      )
        return fail("Mật khẩu mới cần 10–128 ký tự.");
      if (db) {
        const verify = createClient(url!, publish!, {
          auth: { persistSession: false, autoRefreshToken: false },
        });
        const check = await verify.auth.signInWithPassword({
          email: name + "@studyhub.example.com",
          password,
        });
        if (check.error) return loginFail();
        await verify.auth.signOut({ scope: "local" });
        const { error } = await db.auth.updateUser({ password: value });
        if (error)
          return fail(
            "Không thể đổi mật khẩu. Hãy đăng nhập lại và thử mật khẩu khác.",
          );
        const { data } = await db.auth.getSession();
        if (data.session)
          save(
            data.session.access_token,
            data.session.refresh_token,
            jar.get("keep")?.value === "1",
          );
      } else {
        if (!validPassword(name, password)) return loginFail();
        const salt = randomBytes(16).toString("hex");
        write(name, {
          salt,
          hash: scryptSync(value, salt, 64).toString("hex"),
        });
      }
      return respond({ ok: true });
    }
    if (
      action === "read" &&
      typeof key === "string" &&
      Object.hasOwn(content.bodies, key)
    )
      return respond({ html: (content.bodies as Record<string, string>)[key] });
    const file = name + "-data";
    const state: Record<string, string> =
      !db && fs.existsSync(".local/" + file + ".json") ? read(file) : {};
    if (action === "init") {
      if (db)
        for (let start = 0; ; start += 500) {
          const { data, error } = await db
            .from("study_items")
            .select("item,value")
            .eq("user_id", uid)
            .order("item")
            .range(start, start + 499);
          if (error) throw error;
          for (const row of data) state[row.item] = row.value;
          if (data.length < 500) break;
        }
      return respond({
        name,
        state,
        courses: content.index,
        local,
        lessons,
        planTitles: plan.days.map((d) => d.title),
      });
    }
    if (
      action === "put" &&
      typeof key === "string" &&
      /^[a-z][a-z0-9:-]{0,179}$/.test(key) &&
      typeof value === "string" &&
      value.length <= 30000
    ) {
      if (db) {
        const { error } = await db
          .from("study_items")
          .upsert({ user_id: uid, item: key, value });
        if (error) throw error;
      } else {
        state[key] = value;
        write(file, state);
      }
      return respond({ ok: true });
    }
    return fail("Yêu cầu không hợp lệ.");
  } catch {
    return respond(
      {
        error:
          "Không thể truy cập dữ liệu. Kiểm tra kết nối và cấu hình máy chủ.",
      },
      500,
    );
  }
}
