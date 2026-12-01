import { useEffect } from "preact/hooks";
import { mountGhosts } from "../sections/ghosts/mountGhosts.js";

export default function useGhostField(fieldRef) {
  useEffect(() => {
    if (!fieldRef.current) return;
    return mountGhosts(fieldRef.current);
  }, [fieldRef]);
}
