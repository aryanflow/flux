import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/index";

export type FluxDb = ReturnType<typeof createDb>;

export function createDb(connectionString: string) {
	const client = postgres(connectionString);
	return drizzle(client, { schema });
}

export { schema };
