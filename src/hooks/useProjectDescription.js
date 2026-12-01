import { useEffect, useState } from "preact/hooks";

export default function useProjectDescription(descriptionRef, projectId) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
    if (descriptionRef.current) descriptionRef.current.scrollTop = 0;
  }, [descriptionRef, projectId]);

  return [expanded, setExpanded];
}
