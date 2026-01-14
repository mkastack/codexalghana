import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY, SOCIAL_LINKS } from "@/lib/constants";

const AdminSettings = () => {
  return (
    <AdminLayout title="Settings">
      <div className="space-y-6">
        <p className="text-muted-foreground">Manage your website settings</p>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  Company Name
                </label>
                <p className="font-semibold">{COMPANY.fullName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  Admin Email
                </label>
                <p className="font-semibold">{COMPANY.adminEmail}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Social Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  LinkedIn
                </label>
                <a 
                  href={SOCIAL_LINKS.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {SOCIAL_LINKS.linkedin}
                </a>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  GitHub
                </label>
                <a 
                  href={SOCIAL_LINKS.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {SOCIAL_LINKS.github}
                </a>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  X (Twitter)
                </label>
                <a 
                  href={SOCIAL_LINKS.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {SOCIAL_LINKS.twitter}
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              To grant admin access to a new user, they must first create an account. 
              Then, an existing admin can add the 'admin' role to their account directly in the database.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
