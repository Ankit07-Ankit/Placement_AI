import { WebWorkerMLCEngineHandler } from './webllm.mjs';
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = event => handler.onmessage(event);
