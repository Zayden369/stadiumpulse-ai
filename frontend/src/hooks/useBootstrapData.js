import { useEffect, useState } from "react";
import { api } from "../services/api.js";

const fallbackData = {
  zones: [],
  crowdMetrics: [],
  transportOptions: [],
  eventSchedule: [],
  announcements: [],
  staffTasks: []
};

export function useBootstrapData() {
  const [data, setData] = useState(fallbackData);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    api
      .bootstrap()
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setStatus("ready");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, status, error };
}
