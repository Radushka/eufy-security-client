/**
 * Worker-thread entry point for {@link decodeV2ImageAuto}.
 *
 * The auto-detection decodes the image dozens of times with the pure-JS jpeg-js
 * decoder, which takes seconds of synchronous CPU time (about 2 s for a 288x176
 * thumbnail, 10 s for 1272x720 and 30 s for 1920x1080 on a small machine). Run on
 * the main thread, that blocks the event loop, the P2P heartbeats are not
 * answered and every station disconnects. See {@link decodeV2ImageAutoInWorker}.
 */
import { parentPort, workerData } from "worker_threads";

import { decodeV2ImageAuto } from "./decodeImageV2";

decodeV2ImageAuto(Buffer.from((workerData as { data: Uint8Array }).data))
  .then((auto) => parentPort?.postMessage({ jpeg: auto ? auto.jpeg : null }))
  .catch(() => parentPort?.postMessage({ jpeg: null }));
