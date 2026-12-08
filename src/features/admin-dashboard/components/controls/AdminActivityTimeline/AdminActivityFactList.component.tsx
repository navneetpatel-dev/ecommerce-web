import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { cn } from "@/shared/utils/dom/cn";
import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import type { ActivityFact } from "../../../types/controls/adminControls.types";
import {
  activityFactLabel,
  activityFactText,
  isWideFact,
} from "../../../utils/controls/formatActivityFact";

function FactRow({ fact }: { fact: ActivityFact }) {
  const text = activityFactText(fact);
  return (
    <div className={cn(styles.fact, isWideFact(fact.key) && styles.factWide)}>
      <dt className={styles.factLabel}>{activityFactLabel(fact.key)}</dt>
      <dd className={styles.factValue}>
        {fact.kind === "status" ? (
          <StatusBadge status={String(fact.value)} label={text} />
        ) : (
          text
        )}
      </dd>
    </div>
  );
}

export function AdminActivityFactList({ facts }: { facts: ActivityFact[] }) {
  return (
    <dl className={styles.facts}>
      {facts.map((fact) => (
        <FactRow key={fact.key} fact={fact} />
      ))}
    </dl>
  );
}
