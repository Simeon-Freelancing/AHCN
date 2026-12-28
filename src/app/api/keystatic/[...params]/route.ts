import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "@keystatic-config";
import { editorEnabled } from "@/lib/editor";

const off = async () => new Response("Not found", { status: 404 });

export const { GET, POST } = editorEnabled ? makeRouteHandler({ config }) : { GET: off, POST: off };
