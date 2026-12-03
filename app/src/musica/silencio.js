// Preferencia de silencio. Clave aparte de casa-habitos:v1: es de la persona, no de sus hábitos (spec 26).
import { crearStorageEnMemoria } from '../datos/index.js';

export const CLAVE_SILENCIO = 'casa-habitos:silencio';

function storagePorDefecto() {
  try {
    return globalThis.localStorage ?? crearStorageEnMemoria();
  } catch {
    return crearStorageEnMemoria(); // bloqueado: la preferencia dura hasta recargar
  }
}

/** @param {Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>} [storage] */
export function crearPreferenciaSilencio(storage = storagePorDefecto()) {
  return {
    estaSilenciada() {
      try { return storage.getItem(CLAVE_SILENCIO) === '1'; } catch { return false; }
    },
    /** @param {boolean} silenciada */
    guardarSilencio(silenciada) {
      try {
        if (silenciada) storage.setItem(CLAVE_SILENCIO, '1');
        else storage.removeItem(CLAVE_SILENCIO);
      } catch { /* sin storage: vale para esta visita */ }
    },
  };
}
