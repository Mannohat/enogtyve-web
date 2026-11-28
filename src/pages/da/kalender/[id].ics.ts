import type { APIRoute, GetStaticPaths } from "astro";
import { conferences, type Conference } from "../../../data/events";
import { buildIcs } from "../../../lib/calendar";

export const getStaticPaths = (() =>
  conferences.map((conf) => ({ params: { id: conf.id }, props: { conf } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(buildIcs((props as { conf: Conference }).conf, "da"), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
