import { createClient } from "redis";

const redis = await createClient();
redis.on("error", (err: Error) => console.log("Redis Client Error", err));
await redis.connect();

const key = "fresh:counter";

console.log("=== Redis Counter Test ===");

console.log("1. Checking initial counter value...");
const initialValue = await redis.get(key);
console.log("Initial value:", initialValue ?? 0);

console.log("\n2. Incrementing counter...");
await redis.incr(key);
const value1 = await redis.get(key);
console.log("After first increment:", value1);

console.log("\n3. Incrementing counter again...");
await redis.incr(key);
const value2 = await redis.get(key);
console.log("After second increment:", value2);

console.log("\n4. Setting counter to 5...");
await redis.set(key, 5);
const setValue = await redis.get(key);
console.log("After setting to 5:", setValue);

console.log("\n5. Incrementing counter after setting...");
await redis.incr(key);
const newValue = await redis.get(key);
console.log("After incrementing:", newValue);

console.log("\n6. Cleaning up test data...");
await redis.del(key);
const cleanupValue = await redis.get(key);
console.log("After cleanup:", cleanupValue ?? "Key deleted");

console.log("\n=== Test Complete ===");
await redis.quit();
