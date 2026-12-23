import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { cn } from "@/shared/utils/dom/cn";
import type { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

import { fitFigureStyle } from "@/shared/utils/display/fitFigure";
import { statCardStyles } from "../../styles/display/displayComponents.styles";

interface StatCardProps {
  title: string;
  value: number | string | ReactNode;
  icon?: LucideIcon;
  valueClassName?: string;
  isLoading?: boolean;
  size?: "sm" | "md" | "lg";
}

export function StatCard({
  title,
  value,
  icon: Icon,
  valueClassName,
  isLoading,
  size = "md",
}: StatCardProps) {
  const headerLayout = cn(
    statCardStyles.header,
    Icon && statCardStyles.headerLayout,
  );
  const titleTone = cn(Icon ? statCardStyles.titleTone : "");
  const iconElement = Icon && <Icon className={statCardStyles.icon} />;
  const valueElement = isLoading ? (
    <Skeleton className={statCardStyles.skeleton} />
  ) : (
    <p
      style={fitFigureStyle(value)}
      className={cn(
        statCardStyles.value,
        statCardStyles.sizes[size],
        valueClassName,
      )}
    >
      {value}
    </p>
  );

  return (
    <Card className={statCardStyles.card}>
      <CardHeader className={headerLayout}>
        <CardTitle className={titleTone}>{title}</CardTitle>
        {iconElement}
      </CardHeader>
      <CardContent className={statCardStyles.content}>
        {valueElement}
      </CardContent>
    </Card>
  );
}
