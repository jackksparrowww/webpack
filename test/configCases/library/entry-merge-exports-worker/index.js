import { Worker } from "worker_threads";

it("should run a worker that merges every entry module's exports", async () => {
	const worker = new Worker(
		/* webpackEntryOptions: { name: "merged-worker", library: { entryExports: "all" } } */
		new URL("./worker.js", import.meta.url)
	);
	try {
		const msg = await new Promise((resolve, reject) => {
			worker.on("message", resolve);
			worker.on("error", reject);
		});
		expect(msg).toBe("ok");
	} finally {
		await worker.terminate();
	}
});
