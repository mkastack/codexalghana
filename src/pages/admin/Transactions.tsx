import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react";

const statusVariant = (status: string) => {
  switch (status) {
    case "success":
      return "default";
    case "pending":
      return "secondary";
    case "failed":
      return "destructive";
    default:
      return "outline";
  }
};

const AdminTransactions = () => {
  const { data: transactions, isLoading } = useQuery({
    queryKey: ["admin-transactions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const totalRevenue = transactions
    ?.filter((t) => t.status === "success")
    .reduce((sum, t) => sum + t.amount, 0) ?? 0;

  const successCount = transactions?.filter((t) => t.status === "success").length ?? 0;
  const pendingCount = transactions?.filter((t) => t.status === "pending").length ?? 0;

  const stats = [
    { title: "Total Revenue", value: `₵${(totalRevenue / 100).toLocaleString()}`, icon: DollarSign },
    { title: "Total Transactions", value: transactions?.length ?? 0, icon: TrendingUp },
    { title: "Successful", value: successCount, icon: CheckCircle },
    { title: "Pending", value: pendingCount, icon: Clock },
  ];

  return (
    <AdminLayout title="Transactions">
      <div className="space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="w-5 h-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Payment Records</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
              </div>
            ) : !transactions?.length ? (
              <p className="text-center py-8 text-muted-foreground">No transactions yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Channel</TableHead>
                      <TableHead>Reference</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((tx) => (
                      <TableRow key={tx.id}>
                        <TableCell className="whitespace-nowrap">
                          {format(new Date(tx.created_at), "MMM d, yyyy HH:mm")}
                        </TableCell>
                        <TableCell>{tx.email}</TableCell>
                        <TableCell className="capitalize">{tx.plan}</TableCell>
                        <TableCell>
                          {tx.currency === "GHS" ? "₵" : tx.currency}{" "}
                          {(tx.amount / 100).toLocaleString()}
                        </TableCell>
                        <TableCell className="capitalize">{tx.channel ?? "—"}</TableCell>
                        <TableCell className="font-mono text-xs max-w-[120px] truncate">
                          {tx.reference}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusVariant(tx.status)}>{tx.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminTransactions;
