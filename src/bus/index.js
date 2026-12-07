import mitt from 'mitt'

const bus = /** @type {import('mitt').Emitter<{ msg: { name?: string } }>} */ (mitt())
export default bus
