import { useEffect, useRef, useState, type MouseEvent } from "react";
import { writeToClipboard } from "@/shared/utils/dom/clipboard";

export function useRecordDetailCopy(value: string) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const handleCopy = async (event: MouseEvent) => {
    event.stopPropagation();
    if (timer.current) clearTimeout(timer.current);
    const success = Boolean(value) && (await writeToClipboard(value));
    setCopied(success);
    setFailed(!success);
    timer.current = setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2000);
  };
  return { copied, failed, handleCopy };
}
