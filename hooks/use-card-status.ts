import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "card_statuses";

export type CardStatus = "known" | "stillLearning";
export type StatusMap = Record<number, CardStatus>;

export function useCardStatus(totalCards: number) {
  const [statuses, setStatuses] = useState<StatusMap>({});
  const [loading, setLoading] = useState(true);

  const loadFromStorage = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        setStatuses(JSON.parse(raw));
      } else {
        setStatuses({});
      }
    } catch {
      setStatuses({});
    }
  }, []);

  useEffect(() => {
    loadFromStorage().finally(() => setLoading(false));
  }, [loadFromStorage]);

  // Re-read from storage whenever this screen gains focus so
  // both tabs stay in sync without needing shared context.
  useFocusEffect(
    useCallback(() => {
      loadFromStorage();
    }, [loadFromStorage])
  );

  const persist = useCallback(async (next: StatusMap) => {
    setStatuses(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const getStatus = useCallback(
    (id: number): CardStatus => statuses[id] ?? "stillLearning",
    [statuses]
  );

  const setStatus = useCallback(
    (id: number, status: CardStatus) => {
      const next = { ...statuses, [id]: status };
      persist(next);
    },
    [statuses, persist]
  );

  const resetAll = useCallback(() => {
    persist({});
  }, [persist]);

  const knownCount = Object.values(statuses).filter(
    (s) => s === "known"
  ).length;

  return { getStatus, setStatus, resetAll, loading, knownCount, totalCards };
}
