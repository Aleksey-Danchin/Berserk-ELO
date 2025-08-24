import { useAppStore } from "./useAppStore";
import { players, matches, tournaments } from "./data";

useAppStore.getState().initState({ players, matches, tournaments });
