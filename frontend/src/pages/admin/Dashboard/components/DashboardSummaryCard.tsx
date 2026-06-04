import { type LucideIcon } from "lucide-react";

type Props = {
  title: string;
  value: string | number;
  Icon: LucideIcon;
};

const DashboardSummaryCard = ({ title, value, Icon }: Props) => {
  return (
    <div className="product-card p-6 bg-surface border border-card-border">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-label-md text-on-surface-variant">{title}</h2>
          <p className="text-headline-md text-primary tracking-tight">
            {value}
          </p>
        </div>
        <div className="h-12 w-12 bg-secondary-container/10 border border-secondary-container/20 rounded-md flex items-center justify-center shrink-0">
          <Icon className="h-6 w-6 text-secondary" />
        </div>
      </div>
    </div>
  );
};

export default DashboardSummaryCard;
