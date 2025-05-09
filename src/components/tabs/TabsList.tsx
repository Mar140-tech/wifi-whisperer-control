
import { TabsList as ShadcnTabsList, TabsTrigger } from "@/components/ui/tabs";

interface TabsListProps {
  tabs: Array<{
    value: string;
    label: string;
  }>;
}

export const TabsList = ({ tabs }: TabsListProps) => {
  return (
    <ShadcnTabsList className="grid grid-cols-3 md:grid-cols-6 mb-4">
      {tabs.map((tab) => (
        <TabsTrigger key={tab.value} value={tab.value}>
          {tab.label}
        </TabsTrigger>
      ))}
    </ShadcnTabsList>
  );
};
