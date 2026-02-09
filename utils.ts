import { createDefine } from "fresh";
import { createClient } from "redis";

// This specifies the type of "ctx.state" which is used to share
// data among middlewares, layouts and routes.
export interface State {
  redis: ReturnType<typeof createClient>;
}

export const define = createDefine<State>();
