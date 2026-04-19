// import React from 'react';
// import { Card, CardContent } from '@/components/ui/card';
// import { LucideIcon } from 'lucide-react';

// interface StatCardProps {
//   title: string;
//   value: string | number;
//   icon: LucideIcon;
//   description?: string;
//   trend?: { value: number; isPositive: boolean };
//   variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
// }

// export const StatCard: React.FC<StatCardProps> = ({
//   title, value, icon: Icon, description, trend, variant = 'default',
// }) => {
//   const variantStyles = {
//     default: { bg: 'bg-muted/50', icon: 'text-muted-foreground', iconBg: 'bg-muted' },
//     primary: { bg: 'bg-primary/5', icon: 'text-primary', iconBg: 'bg-primary/10' },
//     success: { bg: 'bg-success/5', icon: 'text-success', iconBg: 'bg-success/10' },
//     warning: { bg: 'bg-warning/5', icon: 'text-warning', iconBg: 'bg-warning/10' },
//     danger: { bg: 'bg-destructive/5', icon: 'text-destructive', iconBg: 'bg-destructive/10' },
//   };

//   const styles = variantStyles[variant];

//   return (
//     <Card className={`${styles.bg} border-border/50`}>
//       <CardContent className="p-6">
//         <div className="flex items-center justify-between">
//           <div className="space-y-1">
//             <p className="text-sm font-medium text-muted-foreground">{title}</p>
//             <p className="text-2xl font-bold text-foreground">{value}</p>
//             {description && <p className="text-xs text-muted-foreground">{description}</p>}
//             {trend && (
//               <p className={`text-xs font-medium ${trend.isPositive ? 'text-success' : 'text-destructive'}`}>
//                 {trend.isPositive ? '↑' : '↓'} {trend.value}% vs last week
//               </p>
//             )}
//           </div>
//           <div className={`p-3 rounded-xl ${styles.iconBg}`}>
//             <Icon className={`h-6 w-6 ${styles.icon}`} />
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default StatCard;



import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

export const StatCard: React.FC<StatCardProps> = ({
  title, value, icon: Icon, description, variant = 'default',
}) => {
  const styles = {
    default: { bg: 'bg-muted/50', icon: 'text-muted-foreground', iconBg: 'bg-muted' },
    primary: { bg: 'bg-primary/5', icon: 'text-primary', iconBg: 'bg-primary/10' },
    success: { bg: 'bg-success/5', icon: 'text-success', iconBg: 'bg-success/10' },
    warning: { bg: 'bg-warning/5', icon: 'text-warning', iconBg: 'bg-warning/10' },
    danger: { bg: 'bg-destructive/5', icon: 'text-destructive', iconBg: 'bg-destructive/10' },
  }[variant];

  return (
    <Card className={`${styles.bg} border-border/50`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
          <div className={`p-3 rounded-xl ${styles.iconBg}`}>
            <Icon className={`h-6 w-6 ${styles.icon}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;