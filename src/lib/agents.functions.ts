import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { runAgentMesh } from "./agents.server";

export const deliberate = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ question: z.string().trim().min(5).max(1000), language: z.string().max(40).optional() }).parse(d))
  .handler(async ({ data }) => runAgentMesh(data.question, data.language));
