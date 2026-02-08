import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import { page } from "fresh";

interface IndexData {
  counter: number;
}

export const handler = define.handlers<IndexData>({
  async GET(ctx) {
    const counter = Number(await ctx.state.redis.get("fresh:counter") ?? "0");
    return page<IndexData>({ counter });
  },
  async POST(ctx) {
    await ctx.state.redis.incr("fresh:counter");
    const counter = Number(await ctx.state.redis.get("fresh:counter") ?? "0");
    return page<IndexData>({ counter });
  },
});

export default define.page<typeof handler>(({ data }) => {
  return (
    <div class="px-4 py-8 mx-auto fresh-gradient min-h-screen">
      <Head>
        <title>Fresh counter</title>
      </Head>
      <div class="max-w-screen-md mx-auto flex flex-col items-center justify-center">
        <img
          class="my-6"
          src="/logo.svg"
          width="128"
          height="128"
          alt="the Fresh logo: a sliced lemon dripping with juice"
        />
        <h1 class="text-4xl font-bold">Welcome to Fresh</h1>
        <p class="my-4">
          Try updating this message in the
          <code class="mx-2">./routes/index.tsx</code> file, and refresh.
        </p>
        <form action="/" method="POST" class="my-6">
          <button
            type="submit"
            class="px-6 py-3 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600"
          >
            Increment Counter
          </button>
        </form>
        <div class="my-4 p-4 bg-gray-100 rounded">
          <h3 class="text-lg font-semibold mb-2">Counter</h3>
          <p class="text-sm mt-2">
            Value: {data.counter}
          </p>
        </div>
      </div>
    </div>
  );
});
