const LOG_PREFIX = '[PW]';

export function logInfo(message: string) {
  console.log(`${LOG_PREFIX} INFO: ${message}`);
}

export function logError(message: string) {
  console.error(`${LOG_PREFIX} ERROR: ${message}`);
}

export function logStep(step: number, total: number, message: string) {
  console.log(`${LOG_PREFIX} [${step}/${total}] ${message}`);
}
