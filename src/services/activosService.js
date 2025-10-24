import { saveData, getData } from './storageService';
import { generateId } from '../utils/generateId';

const KEY = 'activos';

export const agregarActivo = async (nuevoActivo) => {
  const activos = await getData(KEY);
  const activoConId = { id: generateId(), ...nuevoActivo };
  await saveData(KEY, [...activos, activoConId]);
  return activoConId;
};

export const listarActivos = async () => await getData(KEY);

export const buscarActivoPorId = async (id) => {
  const activos = await getData(KEY);
  return activos.find((a) => a.id === id);
};
