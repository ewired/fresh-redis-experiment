import { createDefine } from "fresh";
import { Redis } from "ioredis";

// This specifies the type of "ctx.state" which is used to share
// data among middlewares, layouts and routes.
export interface State {
  redis: Redis;
}

export const define = createDefine<State>();
