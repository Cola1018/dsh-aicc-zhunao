// Execution gate for the root main-brain session. Child agents are exempt.
const name = 'main-brain-gate';

const DEFAULT_DENY = ['write', 'edit', 'pwsh', 'bash'];

function apply(ctx, config) {
  if (config && config.enabled === false) return;
  const deny = new Set(
    config && Array.isArray(config.deny) && config.deny.length > 0 ? config.deny : DEFAULT_DENY,
  );
  ctx.on('tools/pre-execute', (exec, next) => {
    const header = exec && exec.agent && exec.agent.session ? exec.agent.session.header : undefined;
    const depth = header ? header.delegationDepth : 0;
    if ((depth === undefined || depth === 0) && exec && deny.has(exec.name)) {
      return {
        kind: 'deny',
        reason: 'Main-brain gate: delegate hands-on work to a child agent.',
      };
    }
    return next();
  });
}

export { name, apply };
export default { name, apply };
